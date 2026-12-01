import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Red2Blue Learning';
export const basePath = '/red2blue-fumadocs';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'purpesec',
  repo: 'red2blue-fumadocs',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
