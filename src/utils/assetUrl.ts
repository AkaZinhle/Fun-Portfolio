/**
 * Resolves static asset paths with Vite's configured BASE_URL.
 * Supports hosting under domain root or GitHub Pages subdirectories (e.g. /living-pixel-portfolio/ or /portfolio/).
 */
export const assetUrl = (path: string): string => {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) {
    return path;
  }

  const base = (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');

  return `${cleanBase}${cleanPath}`;
};
