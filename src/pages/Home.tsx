import { Link } from '@tanstack/react-router'
import { NeonSign } from '../components/NeonSign'
import { Desert } from '../components/Desert'
import { Ufo } from '../components/Ufo'
import { Starfield } from '../components/Starfield'
import { profile, stats, toolbox } from '../data'

export function HomePage() {
  return (
    <>
      <section className="hero">
        <Starfield />
        <div className="hero-inner">
          <NeonSign />
          <div className="hero-copy">
            <h1>{profile.title}, based in {profile.home}.</h1>
            <p className="lede">{profile.intro}</p>
            <div className="hero-actions">
              <Link to="/the-route" className="btn btn-primary">
                Drive the route
              </Link>
              <a className="btn btn-ghost" href={profile.resume} download>
                Download résumé (PDF)
              </a>
            </div>
          </div>
        </div>
        <Ufo />
        <Desert />
      </section>

      <section className="band band-sand" aria-labelledby="odometer">
        <div className="wrap">
          <h2 id="odometer" className="visually-hidden">
            By the numbers
          </h2>
          <ul className="odometer">
            {stats.map((s) => (
              <li key={s.label} className="odo-cell">
                <span className="odo-num">{s.value}</span>
                <span className="odo-label">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="story">
        <div className="wrap two-col">
          <div>
            <h2 id="story" className="section-title">
              Why the road
            </h2>
            <p className="prose">{profile.story}</p>
          </div>
          <div>
            <h2 className="section-title">What’s in the trunk</h2>
            <div className="toolbox">
              {toolbox.map((t) => (
                <div key={t.group}>
                  <h3>{t.group}</h3>
                  <ul className="chips">
                    {t.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
