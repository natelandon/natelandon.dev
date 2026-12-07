import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router'
import { Layout } from './components/Layout'
import { HomePage } from './pages/Home'
import { RoutePage } from './pages/TheRoute'
import { AttractionsPage } from './pages/Attractions'
import { ContactPage } from './pages/Contact'
import { BadgesPage } from './pages/Badges'
import { NotFound } from './pages/NotFound'

const rootRoute = createRootRoute({ component: Layout, notFoundComponent: NotFound })

const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: HomePage })
const theRoute = createRoute({ getParentRoute: () => rootRoute, path: '/the-route', component: RoutePage })
const attractionsRoute = createRoute({ getParentRoute: () => rootRoute, path: '/attractions', component: AttractionsPage })
const badgesRoute = createRoute({ getParentRoute: () => rootRoute, path: '/badges', component: BadgesPage })
const contactRoute = createRoute({ getParentRoute: () => rootRoute, path: '/contact', component: ContactPage })

export const routeTree = rootRoute.addChildren([homeRoute, theRoute, attractionsRoute, badgesRoute, contactRoute])

export const router = createRouter({ routeTree, scrollRestoration: true })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
