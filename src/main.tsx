import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import { router } from './router'
import './styles.css'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 10 * 60 * 1000, retry: 1 } },
})

const root = createRoot(document.getElementById('root')!)

// Dev-only: /og renders the bare 1200×630 share card for screenshotting (npm run og).
if (import.meta.env.DEV && location.pathname === '/og') {
  import('./pages/OgCard').then(({ OgCardPage }) => root.render(<OgCardPage />))
} else {
  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </StrictMode>,
  )
}
