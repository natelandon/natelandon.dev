import { badgeGroups } from '../data'

const total = badgeGroups.reduce((n, g) => n + g.badges.length, 0)

export function BadgesPage() {
  return (
    <div className="page">
      <header className="page-head wrap">
        <h1>Souvenir patches</h1>
        <p className="lede">
          {total} certifications and badges picked up along the way. Where the issuer offers a public record, the badge links to it.
        </p>
      </header>

      {badgeGroups.map((group) => (
        <section key={group.issuer} className="wrap patch-group" aria-labelledby={`issuer-${group.tone}`}>
          <div className="patch-group-head">
            <h2 id={`issuer-${group.tone}`} className="section-title">
              {group.issuer}
              <span className="patch-count"> ({group.badges.length})</span>
            </h2>
            {group.profile && <a href={group.profile.url}>{group.profile.label}</a>}
          </div>
          <ul className={`patches patches-${group.tone}`}>
            {group.badges.map((b) => (
              <li key={b.name} className="patch">
                <svg className="patch-lights" aria-hidden="true">
                  <rect className="bulbs" />
                  <rect className="lit" />
                </svg>
                <h3 className="patch-name">{b.url ? <a href={b.url}>{b.name}</a> : b.name}</h3>
                <p className="patch-meta">
                  Earned {b.earned}
                  {b.note && (
                    <>
                      <br />
                      {b.note}
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
