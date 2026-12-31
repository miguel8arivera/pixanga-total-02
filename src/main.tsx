import '@fontsource-variable/big-shoulders-display'
import '@fontsource-variable/hanken-grotesk'
import { lazy, StrictMode, Suspense, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import { CssBaseline, ThemeProvider } from '@mui/material'
import App from './App'
import { isAdminPage, onRouteChange } from './route'
import { resetScrollOnReload } from './resetScrollOnReload'
import { theme } from './theme'

// Loaded on demand: visitors never download the administration code.
const AdminApp = lazy(() => import('./admin/AdminApp'))

function Root() {
  const admin = useSyncExternalStore(onRouteChange, isAdminPage)
  if (!admin) return <App />
  return (
    <Suspense fallback={null}>
      <AdminApp />
    </Suspense>
  )
}

resetScrollOnReload()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Root />
    </ThemeProvider>
  </StrictMode>,
)
