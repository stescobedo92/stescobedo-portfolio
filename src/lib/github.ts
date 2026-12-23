import catalogSnapshot from '../data/github-catalog.json';

export type GitHubRepoMetadata = {
  repo: string;
  stars: number | null;
  commits: number | null;
  defaultBranch: string | null;
  release: string | null;
  license: string | null;
  languages: string[];
};

export type GitHubCatalogRepo = {
  name: string;
  fullName: string;
  description: string;
  htmlUrl: string;
  homepage: string | null;
  pushedAt: string;
  isFork?: boolean;
  stars: number;
  commits: number | null;
  defaultBranch: string | null;
  release: string | null;
  license: string | null;
  primaryLanguage: string | null;
  languages: string[];
};

export type GitHubOwnerRepo = {
  name: string;
  fullName: string;
  description: string;
  htmlUrl: string;
  homepage: string | null;
  metadata: GitHubRepoMetadata;
};

export type GitHubPinnedRepo = GitHubOwnerRepo;

export type GitHubUserProfile = {
  avatarUrl: string | null;
  bio: string | null;
  publicRepos: number | null;
  privateRepos: number;
  totalRepos: number | null;
};

const apiBase = 'https://api.github.com';
const profileCache = new Map<string, Promise<GitHubUserProfile>>();
const apiHeaders = () => {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const token = import.meta.env.GITHUB_TOKEN || process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
};

const parseLastPage = (link: string | null) => {
  if (!link) return null;
  const match = link.match(/<[^>]*[?&]page=(\d+)[^>]*>;\s*rel="last"/);
  return match ? Number(match[1]) : null;
};

const fetchJson = async <T>(path: string): Promise<{ data: T | null; response: Response | null }> => {
  try {
    const response = await fetch(`${apiBase}${path}`, { headers: apiHeaders() });
    if (!response.ok) return { data: null, response };
    return { data: (await response.json()) as T, response };
  } catch {
    return { data: null, response: null };
  }
};

const fetchGraphql = async <T>(
  query: string,
  variables: Record<string, unknown>,
): Promise<{ data: T | null; response: Response | null }> => {
  const token = import.meta.env.GITHUB_TOKEN || process.env.GITHUB_TOKEN;
  if (!token) return { data: null, response: null };

  try {
    const response = await fetch(`${apiBase}/graphql`, {
      method: 'POST',
      headers: {
        ...apiHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, variables }),
    });
    if (!response.ok) return { data: null, response };
    const payload = (await response.json()) as { data?: T; errors?: unknown[] };
    if (payload.errors?.length) return { data: null, response };
    return { data: payload.data ?? null, response };
  } catch {
    return { data: null, response: null };
  }
};

const getCommitCount = async (repo: string, defaultBranch: string | null) => {
  if (!defaultBranch) return null;
  const sha = encodeURIComponent(defaultBranch);
  const { data, response } = await fetchJson<unknown[]>(`/repos/${repo}/commits?sha=${sha}&per_page=1`);
  if (!response) return null;
  const lastPage = parseLastPage(response.headers.get('link'));
  if (lastPage !== null) return lastPage;
  return Array.isArray(data) ? data.length : null;
};

const getLanguages = async (repo: string) => {
  const { data } = await fetchJson<Record<string, number>>(`/repos/${repo}/languages`);
  if (!data) return [];
  return Object.entries(data)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
    .map(([language]) => language);
};

type OwnedRepoCounts = {
  publicCount: number;
  privateCount: number;
  total: number;
};

const getGraphqlOwnedRepoCounts = async (username: string): Promise<OwnedRepoCounts | null> => {
  const { data } = await fetchGraphql<{
    viewer?: {
      login?: string;
      publicOwned?: { totalCount?: number };
      privateOwned?: { totalCount?: number };
    };
  }>(
    `query ViewerOwnedRepoCounts {
      viewer {
        login
        publicOwned: repositories(ownerAffiliations: [OWNER], privacy: PUBLIC) {
          totalCount
        }
        privateOwned: repositories(ownerAffiliations: [OWNER], privacy: PRIVATE) {
          totalCount
        }
      }
    }`,
    {},
  );

  const viewer = data?.viewer;
  if (viewer?.login?.toLowerCase() !== username.toLowerCase()) return null;

  const publicCount = viewer.publicOwned?.totalCount;
  const privateCount = viewer.privateOwned?.totalCount;
  if (typeof publicCount !== 'number' || typeof privateCount !== 'number') return null;

  return {
    publicCount,
    privateCount,
    total: publicCount + privateCount,
  };
};

const getAuthenticatedOwnedRepoCounts = async (
  username: string,
): Promise<OwnedRepoCounts | null> => {
  type RepoPageItem = {
    full_name?: string;
    private?: boolean;
    owner?: { login?: string };
  };

  const firstPage = await fetchJson<RepoPageItem[]>(
    '/user/repos?per_page=100&type=owner&sort=pushed&page=1',
  );

  if (!firstPage.response?.ok || !Array.isArray(firstPage.data)) return null;

  const lastPage = parseLastPage(firstPage.response.headers.get('link')) ?? 1;
  const pages =
    lastPage > 1
      ? await Promise.all(
          Array.from({ length: lastPage - 1 }, (_, index) =>
            fetchJson<RepoPageItem[]>(
              `/user/repos?per_page=100&type=owner&sort=pushed&page=${index + 2}`,
            ),
          ),
        )
      : [];

  if (pages.some((page) => !page.response?.ok || !Array.isArray(page.data))) return null;

  let publicCount = 0;
  let privateCount = 0;
  for (const page of [firstPage, ...pages]) {
    for (const repo of page.data ?? []) {
      if (repo.owner?.login?.toLowerCase() !== username.toLowerCase()) continue;
      if (repo.private) privateCount += 1;
      else publicCount += 1;
    }
  }

  return {
    publicCount,
    privateCount,
    total: publicCount + privateCount,
  };
};

const getLatestReleaseOrTag = async (repo: string): Promise<string | null> => {
  const { data: releases } = await fetchJson<{ tag_name?: string }[]>(
    `/repos/${repo}/releases?per_page=1`,
  );
  if (Array.isArray(releases) && releases[0]?.tag_name) {
    return releases[0].tag_name;
  }

  const { data: tags } = await fetchJson<{ name?: string }[]>(
    `/repos/${repo}/tags?per_page=1`,
  );
  if (Array.isArray(tags) && tags[0]?.name) {
    return tags[0].name;
  }

  return null;
};

const catalogList = catalogSnapshot as GitHubCatalogRepo[];
const catalogByFullName = new Map(
  catalogList.map((item) => [item.fullName.toLowerCase(), item]),
);
const ownerCatalogCache = new Map<string, Promise<GitHubCatalogRepo[]>>();

export const getOwnerRepoCatalog = (username: string): Promise<GitHubCatalogRepo[]> => {
  const cacheKey = username.toLowerCase();
  const cached = ownerCatalogCache.get(cacheKey);
  if (cached) return cached;

  const task = (async () => {
    const token = import.meta.env.GITHUB_TOKEN || process.env.GITHUB_TOKEN;
    if (!token) return catalogList;

    const liveItems: GitHubCatalogRepo[] = [];
    let cursor: string | null = null;
    const query = `
      query OwnerPublicCatalog($login: String!, $cursor: String) {
        user(login: $login) {
          repositories(
            first: 25
            after: $cursor
            ownerAffiliations: [OWNER]
            privacy: PUBLIC
            orderBy: { field: PUSHED_AT, direction: DESC }
          ) {
            pageInfo { hasNextPage endCursor }
            nodes {
              name
              nameWithOwner
              description
              url
              homepageUrl
              pushedAt
              isFork
              stargazerCount
              primaryLanguage { name }
              languages(first: 6, orderBy: { field: SIZE, direction: DESC }) { nodes { name } }
              licenseInfo { spdxId }
              latestRelease { tagName }
              refs(refPrefix: "refs/tags/", first: 1, orderBy: { field: TAG_COMMIT_DATE, direction: DESC }) {
                nodes { name }
              }
              defaultBranchRef {
                name
                target { ... on Commit { history { totalCount } } }
              }
            }
          }
        }
      }
    `;

    for (let page = 0; page < 15; page += 1) {
      const { data } = await fetchGraphql<{
        user?: {
          repositories?: {
            pageInfo?: { hasNextPage?: boolean; endCursor?: string | null };
            nodes?: {
              name?: string;
              nameWithOwner?: string;
              description?: string | null;
              url?: string;
              homepageUrl?: string | null;
              pushedAt?: string;
              isFork?: boolean;
              stargazerCount?: number;
              primaryLanguage?: { name?: string } | null;
              languages?: { nodes?: { name?: string }[] };
              licenseInfo?: { spdxId?: string | null } | null;
              latestRelease?: { tagName?: string } | null;
              refs?: { nodes?: { name?: string }[] };
              defaultBranchRef?: {
                name?: string;
                target?: { history?: { totalCount?: number } };
              } | null;
            }[];
          };
        };
      }>(query, { login: username, cursor });

      const conn = data?.user?.repositories;
      const nodes = conn?.nodes;
      if (!Array.isArray(nodes)) return catalogList;

      for (const node of nodes) {
        if (!node.name || !node.nameWithOwner || !node.url) continue;
        const spdx = node.licenseInfo?.spdxId;
        const license = spdx && spdx !== 'NOASSERTION' ? spdx : null;
        const release = node.latestRelease?.tagName ?? node.refs?.nodes?.[0]?.name ?? null;
        const languages = (node.languages?.nodes ?? [])
          .map((l) => l?.name)
          .filter((l): l is string => Boolean(l));
        const primaryLanguage = node.primaryLanguage?.name ?? languages[0] ?? null;

        liveItems.push({
          name: node.name,
          fullName: node.nameWithOwner,
          description: node.description ?? 'A repository on GitHub.',
          htmlUrl: node.url,
          homepage: node.homepageUrl || null,
          pushedAt: node.pushedAt ?? '',
          isFork: Boolean(node.isFork),
          stars: typeof node.stargazerCount === 'number' ? node.stargazerCount : 0,
          commits:
            typeof node.defaultBranchRef?.target?.history?.totalCount === 'number'
              ? node.defaultBranchRef.target.history.totalCount
              : null,
          defaultBranch: node.defaultBranchRef?.name ?? null,
          release,
          license,
          primaryLanguage,
          languages: languages.length > 0 ? languages : primaryLanguage ? [primaryLanguage] : [],
        });
      }

      if (!conn?.pageInfo?.hasNextPage || !conn.pageInfo.endCursor) break;
      cursor = conn.pageInfo.endCursor;
    }

    if (liveItems.length > 0) {
      liveItems.sort((a, b) => {
        const forkDiff = Number(Boolean(a.isFork)) - Number(Boolean(b.isFork));
        if (forkDiff !== 0) return forkDiff;
        return String(b.pushedAt || '').localeCompare(String(a.pushedAt || ''));
      });
      return liveItems;
    }
    return catalogList;
  })();

  ownerCatalogCache.set(cacheKey, task);
  return task;
};

export const getRepoMetadata = async (repo: string): Promise<GitHubRepoMetadata> => {
  const snap = catalogByFullName.get(repo.toLowerCase());
  const fallback: GitHubRepoMetadata = {
    repo,
    stars: snap?.stars ?? null,
    commits: snap?.commits ?? null,
    defaultBranch: snap?.defaultBranch ?? null,
    release: snap?.release ?? null,
    license: snap?.license ?? null,
    languages: snap?.languages ?? [],
  };

  const { data } = await fetchJson<{
    stargazers_count?: number;
    default_branch?: string;
    license?: { spdx_id?: string | null } | null;
  }>(`/repos/${repo}`);

  if (!data) return fallback;

  const defaultBranch = data.default_branch ?? snap?.defaultBranch ?? null;
  const spdx = data.license?.spdx_id;
  const license = spdx && spdx !== 'NOASSERTION' ? spdx : null;
  const [release, commits, languages] = await Promise.all([
    getLatestReleaseOrTag(repo),
    getCommitCount(repo, defaultBranch),
    getLanguages(repo),
  ]);

  return {
    repo,
    stars: typeof data.stargazers_count === 'number' ? data.stargazers_count : fallback.stars,
    commits: commits ?? fallback.commits,
    defaultBranch,
    release: release ?? fallback.release,
    license,
    languages: languages.length > 0 ? languages : fallback.languages,
  };
};

export const getReposMetadata = async (repos: string[]) => {
  const uniqueRepos = Array.from(new Set(repos.filter(Boolean)));
  const entries = await Promise.all(uniqueRepos.map(async (repo) => [repo, await getRepoMetadata(repo)] as const));
  return Object.fromEntries(entries) as Record<string, GitHubRepoMetadata>;
};

export const getOwnerReposMetadata = async (
  owner: string,
  excludedRepos: string[],
  limit = 9,
): Promise<GitHubOwnerRepo[]> => {
  type PublicOwnerRepoItem = {
    name?: string;
    full_name?: string;
    description?: string | null;
    html_url?: string;
    homepage?: string | null;
    fork?: boolean;
    private?: boolean;
    language?: string | null;
    owner?: { login?: string };
  };

  const excluded = new Set(excludedRepos.map((repo) => repo.toLowerCase()));
  const firstPage = await fetchJson<PublicOwnerRepoItem[]>(
    `/users/${encodeURIComponent(owner)}/repos?per_page=100&sort=pushed&type=owner&page=1`,
  );

  if (!firstPage.response?.ok || !Array.isArray(firstPage.data)) return [];

  const lastPage = Math.min(parseLastPage(firstPage.response.headers.get('link')) ?? 1, 10);
  const restPages =
    lastPage > 1
      ? await Promise.all(
          Array.from({ length: lastPage - 1 }, (_, index) =>
            fetchJson<PublicOwnerRepoItem[]>(
              `/users/${encodeURIComponent(owner)}/repos?per_page=100&sort=pushed&type=owner&page=${index + 2}`,
            ),
          ),
        )
      : [];

  const data = [firstPage, ...restPages].flatMap((page) =>
    Array.isArray(page.data) ? page.data : [],
  );

  const repos = data
    .filter((repo) => {
      const fullName = repo.full_name?.toLowerCase();
      return (
        Boolean(repo.name && repo.full_name && repo.html_url) &&
        !repo.fork &&
        !repo.private &&
        repo.owner?.login?.toLowerCase() === owner.toLowerCase() &&
        Boolean(fullName && !excluded.has(fullName))
      );
    })
    .slice(0, limit);

  return Promise.all(
    repos.map(async (repo) => {
      const fullName = repo.full_name as string;
      const metadata = await getRepoMetadata(fullName);
      const languages = metadata.languages.length > 0 ? metadata.languages : repo.language ? [repo.language] : [];
      return {
        name: repo.name as string,
        fullName,
        description: repo.description ?? 'A repository on GitHub.',
        htmlUrl: repo.html_url as string,
        homepage: repo.homepage ?? null,
        metadata: {
          ...metadata,
          languages,
        },
      };
    }),
  );
};

const repoFromFullName = async (fullName: string): Promise<GitHubPinnedRepo> => {
  const metadata = await getRepoMetadata(fullName);
  const { data } = await fetchJson<{
    name?: string;
    full_name?: string;
    description?: string | null;
    html_url?: string;
    homepage?: string | null;
    language?: string | null;
  }>(`/repos/${fullName}`);
  const name = data?.name ?? fullName.split('/')[1] ?? fullName;
  const languages = metadata.languages.length > 0 ? metadata.languages : data?.language ? [data.language] : [];

  return {
    name,
    fullName: data?.full_name ?? fullName,
    description: data?.description ?? 'A repository on GitHub.',
    htmlUrl: data?.html_url ?? `https://github.com/${fullName}`,
    homepage: data?.homepage ?? null,
    metadata: {
      ...metadata,
      languages,
    },
  };
};

export const getPinnedReposMetadata = async (
  username: string,
  fallbackRepos: string[],
): Promise<GitHubPinnedRepo[]> => {
  const { data } = await fetchGraphql<{
    user?: {
      pinnedItems?: {
        nodes?: {
          __typename?: string;
          name?: string;
          nameWithOwner?: string;
          description?: string | null;
          url?: string;
          homepageUrl?: string | null;
          stargazerCount?: number;
          primaryLanguage?: { name?: string } | null;
          languages?: { edges?: { size?: number; node?: { name?: string } }[] };
          defaultBranchRef?: { name?: string } | null;
          latestRelease?: { tagName?: string } | null;
        }[];
      };
    };
  }>(
    `query PortfolioPinnedRepos($login: String!) {
      user(login: $login) {
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            __typename
            ... on Repository {
              name
              nameWithOwner
              description
              url
              homepageUrl
              stargazerCount
              primaryLanguage { name }
              languages(first: 6, orderBy: { field: SIZE, direction: DESC }) {
                edges { size node { name } }
              }
              defaultBranchRef { name }
              latestRelease { tagName }
            }
          }
        }
      }
    }`,
    { login: username },
  );

  const nodes = data?.user?.pinnedItems?.nodes?.filter((node) => node.__typename === 'Repository') ?? [];
  if (nodes.length > 0) {
    return Promise.all(
      nodes.map(async (node) => {
        const fullName = node.nameWithOwner ?? `${username}/${node.name}`;
        const defaultBranch = node.defaultBranchRef?.name ?? null;
        const languages =
          node.languages?.edges
            ?.filter((edge) => edge.node?.name)
            .sort((a, b) => (b.size ?? 0) - (a.size ?? 0))
            .map((edge) => edge.node?.name as string) ?? [];
        const metadata: GitHubRepoMetadata = {
          repo: fullName,
          stars: typeof node.stargazerCount === 'number' ? node.stargazerCount : null,
          commits: await getCommitCount(fullName, defaultBranch),
          defaultBranch,
          release: node.latestRelease?.tagName ?? null,
          license: null,
          languages: languages.length > 0 ? languages : node.primaryLanguage?.name ? [node.primaryLanguage.name] : [],
        };
        return {
          name: node.name ?? fullName.split('/')[1] ?? fullName,
          fullName,
          description: node.description ?? 'A repository on GitHub.',
          htmlUrl: node.url ?? `https://github.com/${fullName}`,
          homepage: node.homepageUrl ?? null,
          metadata,
        };
      }),
    );
  }

  return Promise.all(fallbackRepos.map(repoFromFullName));
};

export const getUserProfile = (
  username: string,
  options: { knownPrivateRepos?: number; totalReposFallback?: number } = {},
): Promise<GitHubUserProfile> => {
  const cacheKey = `${username}:${options.knownPrivateRepos ?? 0}:${options.totalReposFallback ?? 0}`;
  const cached = profileCache.get(cacheKey);
  if (cached) return cached;

  const profile = (async () => {
    const [{ data: publicData }, graphqlCounts] = await Promise.all([
      fetchJson<{
        avatar_url?: string;
        bio?: string | null;
        public_repos?: number;
      }>(`/users/${encodeURIComponent(username)}`),
      getGraphqlOwnedRepoCounts(username),
    ]);

    const knownPrivate = options.knownPrivateRepos ?? 0;

    if (graphqlCounts) {
      return {
        avatarUrl: publicData?.avatar_url ?? null,
        bio: publicData?.bio ?? null,
        publicRepos: graphqlCounts.publicCount,
        privateRepos: graphqlCounts.privateCount,
        totalRepos: graphqlCounts.total,
      };
    }

    const { data: authenticatedData } = await fetchJson<{
      login?: string;
      public_repos?: number;
      owned_private_repos?: number;
      total_private_repos?: number;
    }>('/user');

    const isAuthenticatedOwner = authenticatedData?.login?.toLowerCase() === username.toLowerCase();
    const authenticatedCounts = isAuthenticatedOwner
      ? await getAuthenticatedOwnedRepoCounts(username)
      : null;

    if (authenticatedCounts) {
      return {
        avatarUrl: publicData?.avatar_url ?? null,
        bio: publicData?.bio ?? null,
        publicRepos: authenticatedCounts.publicCount,
        privateRepos: authenticatedCounts.privateCount,
        totalRepos: authenticatedCounts.total,
      };
    }

    const publicReposFromApi = isAuthenticatedOwner
      ? authenticatedData?.public_repos
      : publicData?.public_repos;

    if (typeof publicReposFromApi === 'number') {
      const authPrivate = isAuthenticatedOwner
        ? authenticatedData?.owned_private_repos ?? authenticatedData?.total_private_repos ?? 0
        : 0;
      const privateRepos = Math.max(authPrivate, knownPrivate);
      return {
        avatarUrl: publicData?.avatar_url ?? null,
        bio: publicData?.bio ?? null,
        publicRepos: publicReposFromApi,
        privateRepos,
        totalRepos: publicReposFromApi + privateRepos,
      };
    }

    const totalRepos = options.totalReposFallback ?? null;
    return {
      avatarUrl: publicData?.avatar_url ?? null,
      bio: publicData?.bio ?? null,
      publicRepos: typeof totalRepos === 'number' ? Math.max(0, totalRepos - knownPrivate) : null,
      privateRepos: knownPrivate,
      totalRepos,
    };
  })();

  profileCache.set(cacheKey, profile);
  return profile;
};
