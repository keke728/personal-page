// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages supplies the deployment URL, including the repository path when needed.
const pagesUrl = new URL(process.env.GITHUB_PAGES_URL || 'https://keke728.github.io/personal-page/');
const base = pagesUrl.pathname.replace(/\/$/, '');

export default defineConfig({
  site: pagesUrl.origin,
  base: pagesUrl.pathname,
  redirects: {
    '/home': `${base}/`,
    '/contact': `${base}/`,
    '/project': `${base}/research/`,
    '/extended-reality': `${base}/xr/`,
    '/health': `${base}/affect/`,
    '/artificial-intelligence': `${base}/ai/`,
  },
});
