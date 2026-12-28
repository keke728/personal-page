// The four research themes by address, used in the menu, on Research and on their own pages.
export const themeNames = {
  accessibility: 'Data Accessibility',
  xr: 'Immersive Visualization',
  affect: 'Affective Visualization',
  ai: 'Human-Centered AI',
};

export type ThemeSlug = keyof typeof themeNames;

export const themeLink = (slug: ThemeSlug) => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${slug}/`;
