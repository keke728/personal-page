// The four research themes by address, used in the menu, on Research and on their own pages.
export const themeNames = {
  accessibility: 'Data Accessibility',
  xr: 'Immersive Visualization',
  affect: 'Affective Visualization',
  ai: 'Human-Centered AI',
};

export type ThemeSlug = keyof typeof themeNames;

// The theme pages are a local preview for now, so the built site links to the same themes
// on the existing website, which keeps its own, longer addresses.
const existingAddresses: Record<ThemeSlug, string> = {
  accessibility: 'accessibility',
  xr: 'extended-reality',
  affect: 'health',
  ai: 'artificial-intelligence',
};

export const themeLink = (slug: ThemeSlug) =>
  import.meta.env.DEV
    ? `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${slug}/`
    : `https://www.kekewu.me/${existingAddresses[slug]}`;
