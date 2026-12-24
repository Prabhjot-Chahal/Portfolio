/** Turn a file name from data.ts (like "photo.jpg") into a URL for a file in public/. */
export function asset(path: string): string {
  if (!path) return ''
  // Full links (https://...) and data URLs are used as they are.
  if (/^([a-z]+:|\/\/)/i.test(path)) return path
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '')
}
