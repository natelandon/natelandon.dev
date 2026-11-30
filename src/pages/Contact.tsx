import { profile } from '../data'

export function ContactPage() {
  return (
    <div className="page">
      <header className="page-head wrap">
        <h1>Send a postcard</h1>
        <p className="lede">Hiring for a senior full-stack or front-end role? I’d like to hear about it.</p>
      </header>

      <div className="wrap">
        <article className="mail">
          <div className="mail-greeting" aria-hidden="true">
            <span className="mail-small">Greetings from</span>
            <span className="mail-big">Lewisville, TX</span>
          </div>
          <div className="mail-back">
            <div className="stamp" aria-hidden="true">
              <span>66</span>
            </div>
            <h2 className="visually-hidden">Contact details</h2>
            <ul className="mail-lines">
              <li>
                <span>Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span>LinkedIn</span>
                <a href={profile.linkedin}>linkedin.com/in/natelandon</a>
              </li>
              <li>
                <span>GitHub</span>
                <a href={profile.github}>github.com/natelandon</a>
              </li>
              <li>
                <span>Résumé</span>
                <a href={profile.resume} download>
                  Download PDF
                </a>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  )
}
