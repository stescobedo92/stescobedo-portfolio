type CachedUserProfile = {
  publicRepos: number;
  avatarUrl: string | null;
};

const CACHE_PREFIX = 'gh:v1:user:';
const USER_TTL = 15 * 60 * 1000; // 15 minutes
const inflight = new Map<string, Promise<CachedUserProfile | null>>();

const cacheGet = (username: string): CachedUserProfile | undefined => {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + username.toLowerCase());
    if (!raw) return undefined;
    const entry = JSON.parse(raw) as { v?: CachedUserProfile; t?: number };
    if (
      !entry ||
      typeof entry.t !== 'number' ||
      Date.now() - entry.t > USER_TTL ||
      typeof entry.v?.publicRepos !== 'number'
    ) {
      return undefined;
    }
    return entry.v;
  } catch {
    return undefined;
  }
};

const cacheSet = (username: string, value: CachedUserProfile): void => {
  try {
    localStorage.setItem(
      CACHE_PREFIX + username.toLowerCase(),
      JSON.stringify({ v: value, t: Date.now() }),
    );
  } catch {
    /* private mode / quota exceeded — caching is best-effort */
  }
};

export const fetchPublicUserProfile = (username: string): Promise<CachedUserProfile | null> => {
  const key = username.trim().toLowerCase();
  if (!key) return Promise.resolve(null);

  const cached = cacheGet(key);
  if (cached) return Promise.resolve(cached);

  const existing = inflight.get(key);
  if (existing) return existing;

  const request = (async () => {
    try {
      const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!response.ok) return null;
      const data = (await response.json()) as {
        public_repos?: number;
        avatar_url?: string;
      };
      if (typeof data.public_repos !== 'number') return null;

      const profile: CachedUserProfile = {
        publicRepos: data.public_repos,
        avatarUrl: typeof data.avatar_url === 'string' ? data.avatar_url : null,
      };
      cacheSet(key, profile);
      return profile;
    } catch {
      return null;
    } finally {
      inflight.delete(key);
    }
  })();

  inflight.set(key, request);
  return request;
};

export const hydrateGitHubProfile = async (defaultUsername = 'stescobedo92'): Promise<void> => {
  const countElements = Array.from(document.querySelectorAll<HTMLElement>('[data-repo-count]'));
  if (countElements.length === 0) return;

  const elementsByUser = new Map<string, HTMLElement[]>();
  for (const el of countElements) {
    const username = (el.dataset.githubUser || defaultUsername).trim();
    if (!username) continue;
    const key = username.toLowerCase();
    const list = elementsByUser.get(key);
    if (list) list.push(el);
    else elementsByUser.set(key, [el]);
  }

  let primaryAvatarUrl: string | null = null;

  await Promise.all(
    Array.from(elementsByUser.values()).map(async (elements) => {
      const username = (elements[0]?.dataset.githubUser || defaultUsername).trim();
      const profile = await fetchPublicUserProfile(username);
      if (!profile) return;

      let latestTotal: number | null = null;
      let latestPrivate = 0;
      for (const el of elements) {
        const privateRepos = Number.parseInt(el.dataset.privateRepos ?? '0', 10) || 0;
        const total = profile.publicRepos + privateRepos;
        el.textContent = String(total);
        latestTotal = total;
        latestPrivate = privateRepos;
      }

      if (latestTotal !== null) {
        window.dispatchEvent(
          new CustomEvent('portfolio:repo-count', {
            detail: { total: latestTotal, publicRepos: profile.publicRepos, privateRepos: latestPrivate },
          }),
        );
      }

      if (!primaryAvatarUrl && profile.avatarUrl && /^https:\/\//i.test(profile.avatarUrl)) {
        primaryAvatarUrl = profile.avatarUrl;
      }
    }),
  );

  if (primaryAvatarUrl) {
    const sizedAvatar = `${primaryAvatarUrl}${primaryAvatarUrl.includes('?') ? '&' : '?'}s=420`;
    document.querySelectorAll<HTMLImageElement>('img[data-github-avatar]').forEach((img) => {
      if (img.src !== sizedAvatar) img.src = sizedAvatar;
    });
  }
};
