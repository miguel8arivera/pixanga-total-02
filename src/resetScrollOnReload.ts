import { isAdminPage } from './route'

// A reload should start at the top (header and hero), not where the user left off.
// Links shared with a section hash still open on that section.
export function resetScrollOnReload() {
  window.history.scrollRestoration = 'manual'

  const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  if (entry?.type !== 'reload') return

  if (window.location.hash && !isAdminPage()) {
    const { pathname, search } = window.location
    window.history.replaceState(window.history.state, '', pathname + search)
  }
  window.scrollTo({ top: 0, behavior: 'instant' })
}
