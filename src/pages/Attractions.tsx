import { useQuery } from '@tanstack/react-query'
import { projects, type Project } from '../data'

type Repo = {
  language: string | null
  stargazers_count: number
  pushed_at: string
}

const repoPathOf = (url: string) => new URL(url).pathname.slice(1)
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

async function fetchRepo(repoPath: string): Promise<Repo> {
  const res = await fetch(`https://api.github.com/repos/${repoPath}`)
  if (!res.ok) throw new Error(`GitHub returned ${res.status}`)
  return res.json()
}

const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

function RepoActivity({ repoPath }: { repoPath: string }) {
  const repo = useQuery({ queryKey: ['repo', repoPath], queryFn: () => fetchRepo(repoPath) })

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

function Billboard({ project }: { project: Project }) {
  const headingId = `project-${slug(project.name)}`
  return (
    <article className="billboard" aria-labelledby={headingId}>
      <div className="billboard-face">
        <h2 id={headingId}>{project.name}</h2>
        <p className="billboard-summary">{project.summary}</p>
        <p>{project.detail}</p>
        <ul className="chips" aria-label="Built with">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <RepoActivity repoPath={repoPathOf(project.url)} />
        <div className="billboard-actions">
          <a className="btn btn-primary" href={project.demoUrl}>
            {project.demoLabel ?? 'Try the live demo'}
            <span className="visually-hidden"> of {project.name}</span>
          </a>
          <a className="btn btn-outline" href={project.url}>
            View the code on GitHub<span className="visually-hidden"> for {project.name}</span>
          </a>
        </div>
      </div>
      <div className="billboard-legs" aria-hidden="true" />
    </article>
  )
}

export function AttractionsPage() {
  return (
    <div className="page">
      <header className="page-head wrap">
        <h1>Roadside attractions</h1>
        <p className="lede">Things I’ve built that are worth pulling over for.</p>
      </header>

      <section className="wrap" aria-label="Projects">
        {projects.map((project) => (
          <Billboard key={project.url} project={project} />
        ))}
      </section>
    </div>
  )
}
