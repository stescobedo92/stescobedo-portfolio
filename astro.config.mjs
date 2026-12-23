import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

const repository = 'stescobedo-portfolio';
const isGitHubPages = process.env.DEPLOY_TARGET === 'github-pages';

export default defineConfig({
  site: isGitHubPages
    ? `https://stescobedo92.github.io/${repository}`
    : 'https://stescobedo.com',
  base: isGitHubPages ? `/${repository}` : '/',
  trailingSlash: 'ignore',
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
