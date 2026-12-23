import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const USERNAME = 'stescobedo92';
const OUTPUT_PATH = resolve(process.cwd(), 'src/data/github-catalog.json');

const getToken = () => {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN.trim();
  return execSync('gh auth token', { encoding: 'utf8' }).trim();
};

const QUERY = `
query OwnerPublicCatalog($login: String!, $cursor: String) {
  user(login: $login) {
    repositories(
      first: 25
      after: $cursor
      ownerAffiliations: [OWNER]
      privacy: PUBLIC
      orderBy: { field: PUSHED_AT, direction: DESC }
    ) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        name
        nameWithOwner
        description
        url
        homepageUrl
        pushedAt
        isFork
        stargazerCount
        primaryLanguage {
          name
        }
        languages(first: 6, orderBy: { field: SIZE, direction: DESC }) {
          nodes {
            name
          }
        }
        licenseInfo {
          spdxId
        }
        latestRelease {
          tagName
        }
        refs(
          refPrefix: "refs/tags/"
          first: 1
          orderBy: { field: TAG_COMMIT_DATE, direction: DESC }
        ) {
          nodes {
            name
          }
        }
        defaultBranchRef {
          name
          target {
            ... on Commit {
              history {
                totalCount
              }
            }
          }
        }
      }
    }
  }
}
`;

const fetchCatalog = async (token) => {
  const items = [];
  let cursor = null;

  for (let page = 0; page < 15; page += 1) {
    let response;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      response = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: QUERY,
          variables: { login: USERNAME, cursor },
        }),
      });
      if (response.ok || response.status < 500) break;
      await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
    }

    if (!response || !response.ok) {
      throw new Error(`GitHub GraphQL failed with HTTP ${response?.status}`);
    }

    const payload = await response.json();
    if (payload.errors?.length) {
      throw new Error(`GitHub GraphQL error: ${JSON.stringify(payload.errors)}`);
    }

    const repoConn = payload.data?.user?.repositories;
    const nodes = repoConn?.nodes ?? [];

    for (const node of nodes) {
      const spdx = node.licenseInfo?.spdxId;
      const license = spdx && spdx !== 'NOASSERTION' ? spdx : null;
      const release = node.latestRelease?.tagName ?? node.refs?.nodes?.[0]?.name ?? null;
      const languages = (node.languages?.nodes ?? [])
        .map((l) => l?.name)
        .filter(Boolean);
      const primaryLanguage = node.primaryLanguage?.name ?? languages[0] ?? null;

      items.push({
        name: node.name,
        fullName: node.nameWithOwner,
        description: node.description ?? 'A repository on GitHub.',
        htmlUrl: node.url,
        homepage: node.homepageUrl || null,
        pushedAt: node.pushedAt,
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

    if (!repoConn?.pageInfo?.hasNextPage || !repoConn.pageInfo.endCursor) break;
    cursor = repoConn.pageInfo.endCursor;
  }

  return items;
};

const token = getToken();
const catalog = (await fetchCatalog(token)).sort((a, b) => {
  if (a.isFork !== b.isFork) return a.isFork ? 1 : -1;
  return String(b.pushedAt || '').localeCompare(String(a.pushedAt || ''));
});
writeFileSync(OUTPUT_PATH, `${JSON.stringify(catalog, null, 2)}\n`, 'utf8');

const withReleases = catalog.filter((r) => Boolean(r.release));
console.log(`Synced ${catalog.length} repos (${withReleases.length} with releases/tags) -> ${OUTPUT_PATH}`);
for (const key of [
  'stescobedo92/dotnet-version-manager',
  'stescobedo92/kaps',
  'stescobedo92/apppass',
  'stescobedo92/wallpaper',
  'stescobedo92/gui-qrcode-generator',
  'stescobedo92/unique_ptr',
]) {
  const found = catalog.find((r) => r.fullName.toLowerCase() === key);
  if (found) {
    console.log(`  ${found.fullName}: stars=${found.stars} commits=${found.commits} release=${found.release ?? 'none'} license=${found.license ?? 'UNLICENSED'}`);
  }
}
