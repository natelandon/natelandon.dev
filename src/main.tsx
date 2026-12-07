import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import { router } from './router'
import { canonicalFor, notFoundMeta, pageMeta } from './seo'
import './styles.css'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 10 * 60 * 1000, retry: 1 } },
})

const container = document.getElementById('root')!

// Keep the title, description and canonical URL in step with the page after client-side navigation.
router.subscribe('onResolved', ({ toLocation }) => {
  const path = toLocation.pathname
  const meta = pageMeta[path] ?? notFoundMeta
  document.title = meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalFor(path))
})

const app = (
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>
)

// Dev-only: /og renders the bare 1200×630 share card for screenshotting (npm run og).
if (import.meta.env.DEV && location.pathname === '/og') {
  import('./pages/OgCard').then(({ OgCardPage }) => createRoot(container).render(<OgCardPage />))
} else if (container.hasChildNodes()) {
  // Production: the page was prerendered at build time (scripts/prerender.mjs), so hydrate it.
  router.load().then(() => hydrateRoot(container, app))
} else {
  createRoot(container).render(app)
}
