import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <div className="page wrap page-head">
      <h1>Road closed</h1>
      <p className="lede">This page doesn’t exist. It may have moved, or the link has a typo.</p>
      <p>
        <Link to="/" className="btn btn-primary">
          Head back home
        </Link>
      </p>
    </div>
  )
}
