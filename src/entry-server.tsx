// Build-time only: renders one route to an HTML string for scripts/prerender.mjs.
import { Suspense } from 'react'
import { renderToString } from 'react-dom/server'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { routeTree } from './router'

export async function render(path: string): Promise<string> {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
    isServer: true,
  })
  await router.load()
  const queryClient = new QueryClient()
  return renderToString(
    <QueryClientProvider client={queryClient}>
      {/* The client router wraps its matches in <Suspense> until hydrated; mirror it so the markup lines up. */}
      <Suspense fallback={null}>
        <RouterProvider router={router} />
      </Suspense>
    </QueryClientProvider>,
  )
}
export { pageMeta, notFoundMeta, canonicalFor } from './seo'
