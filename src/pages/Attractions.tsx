import { useQuery } from '@tanstack/react-query'
import { featured } from '../data'

type Repo = {
  language: string | null
  stargazers_count: number
  pushed_at: string
}

const repoPath = new URL(featured.url).pathname.slice(1)

async function fetchRepo(): Promise<Repo> {
  const res = await fetch(`https://api.github.com/repos/${repoPath}`)
  if (!res.ok) throw new Error(`GitHub returned ${res.status}`)
  return res.json()
}

const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

function RepoActivity() {
  const repo = useQuery({ queryKey: ['repo', repoPath], queryFn: fetchRepo })

  if (repo.isPending) return <p className="billboard-live">Checking GitHub for the latest activity…</p>
  if (repo.isError) return null

  const { language, stargazers_count, pushed_at } = repo.data
  return (
    <p className="billboard-live">
      Last updated {dateFmt.format(new Date(pushed_at))}
      {language && `, mostly ${language}`}
      {stargazers_count > 0 && `, ${stargazers_count} ★`}
    </p>
  )
}

export function AttractionsPage() {
  return (
    <div className="page">
      <header className="page-head wrap">
        <h1>Roadside attractions</h1>
        <p className="lede">Things I’ve built that are worth pulling over for.</p>
      </header>

      <section className="wrap" aria-labelledby="featured">
        <article className="billboard">
          <div className="billboard-face">
            <h2 id="featured">{featured.name}</h2>
            <p className="billboard-summary">{featured.summary}</p>
            <p>{featured.detail}</p>
            <ul className="chips" aria-label="Built with">
              {featured.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <RepoActivity />
            <div className="billboard-actions">
              <a className="btn btn-primary" href={featured.demoUrl}>
                Try the live demo
              </a>
              <a className="btn btn-outline" href={featured.url}>
                View the code on GitHub
              </a>
            </div>
          </div>
          <div className="billboard-legs" aria-hidden="true" />
        </article>
      </section>
    </div>
  )
}
