/** Prefix public asset paths with Vite base URL (e.g. /kianbir/ on GitHub Pages). */
export function assetUrl(path) {
  const normalized = path.startsWith('/') ? path.slice(1) : path
  return `${import.meta.env.BASE_URL}${normalized}`
}
