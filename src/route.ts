// The site is a single page on S3, so the administration screen lives behind a hash: no server
// configuration needed. It is not linked from the site; access is enforced by the API.
export const isAdminPage = () => window.location.hash === '#/admin'

export function onRouteChange(listener: () => void): () => void {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}
