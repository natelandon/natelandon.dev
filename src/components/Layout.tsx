import { Link, Outlet } from '@tanstack/react-router'
import { profile } from '../data'

const stops = [
  { to: '/', label: 'Home' },
  { to: '/the-route', label: 'The route' },
  { to: '/attractions', label: 'Projects' },
  { to: '/badges', label: 'Badges' },
  { to: '/contact', label: 'Contact' },
] as const

export function Layout() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <Link to="/" className="shield" aria-label={`${profile.name}, home`}>
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <path d="M8 6h48l-4 10c4 8 4 16 0 24-4 10-12 16-20 18-8-2-16-8-20-18-4-8-4-16 0-24z" />
          </svg>
          <span>NL</span>
        </Link>
        <nav aria-label="Main">
          <ul className="nav-list">
            {stops.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="nav-link" activeOptions={{ exact: true }} activeProps={{ 'aria-current': 'page' }}>
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>
          Built by {profile.fullName} with React, TanStack Router and TanStack Query.{' '}
          <a href="https://github.com/natelandon/natelandon.dev">See the code on GitHub</a>.
        </p>
      </footer>
    </>
  )
}
