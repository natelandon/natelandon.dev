import { Link } from '@tanstack/react-router'
import { route } from '../data'

export function RoutePage() {
  return (
    <div className="page">
      <header className="page-head wrap">
        <h1>The route so far</h1>
        <p className="lede">
          Every job I’ve held, in the order I drove it. Each mile marker is the year I pulled in.
        </p>
      </header>

      <ol className="highway wrap" aria-label="Career, oldest to newest">
        {route.map((stop, i) => (
          <li key={`${stop.place}-${i}`} className="stop">
            <div className="marker" aria-hidden="true">
              <span className="marker-label">Mile</span>
              <span className="marker-num">{stop.year}</span>
            </div>
            <article className="stop-card">
              <h2>{stop.role}</h2>
              <p className="stop-place">{stop.place}</p>
              <p className="stop-dates">{stop.dates}</p>
              <p>{stop.note}</p>
              <ul className="chips chips-small" aria-label="Tools">
                {stop.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>

      <p className="wrap road-end">
        Still driving. <Link to="/contact">Pick me up for the next stretch.</Link>
      </p>
    </div>
  )
}
