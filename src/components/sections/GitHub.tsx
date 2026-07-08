import { useEffect, useState } from 'react'
import { Github, Star, GitFork, Circle } from 'lucide-react'
import { SectionHeader } from '../ui/SectionHeader'
import { Reveal } from '../ui/Reveal'

const USER = 'nayanvjha'

interface Repo {
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  fork: boolean
  updated_at: string
}

interface ContribDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

interface GhState {
  loading: boolean
  failed: boolean
  repos: Repo[]
  totalStars: number
  languages: string[]
  contributions: ContribDay[]
  contribTotal: number
}

const langColor: Record<string, string> = {
  Python: '#7c8bff',
  TypeScript: '#5ee9c9',
  JavaScript: '#ff7a59',
  'C++': '#8b5cf6',
  HTML: '#ff7a59',
  Shell: '#5ee9c9',
}

function useGithub(): GhState {
  const [state, setState] = useState<GhState>({
    loading: true,
    failed: false,
    repos: [],
    totalStars: 0,
    languages: [],
    contributions: [],
    contribTotal: 0,
  })

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [reposRes, contribRes] = await Promise.allSettled([
          fetch(`https://api.github.com/users/${USER}/repos?sort=updated&per_page=100`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`),
        ])

        let repos: Repo[] = []
        let totalStars = 0
        let languages: string[] = []
        if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
          const all: Repo[] = await reposRes.value.json()
          totalStars = all.reduce((s, r) => s + r.stargazers_count, 0)
          const langCount = new Map<string, number>()
          all.forEach((r) => r.language && langCount.set(r.language, (langCount.get(r.language) ?? 0) + 1))
          languages = [...langCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map((e) => e[0])
          repos = all
            .filter((r) => !r.fork)
            .sort((a, b) => b.stargazers_count - a.stargazers_count || +new Date(b.updated_at) - +new Date(a.updated_at))
            .slice(0, 4)
        }

        let contributions: ContribDay[] = []
        let contribTotal = 0
        if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
          const data = await contribRes.value.json()
          contributions = data.contributions ?? []
          contribTotal = data.total?.lastYear ?? Object.values(data.total ?? {}).reduce((a: number, b) => a + (b as number), 0)
        }

        if (cancelled) return
        const failed = repos.length === 0 && contributions.length === 0
        setState({ loading: false, failed, repos, totalStars, languages, contributions, contribTotal })
      } catch {
        if (!cancelled) setState((s) => ({ ...s, loading: false, failed: true }))
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return state
}

function Heatmap({ days }: { days: ContribDay[] }) {
  // group into weeks (columns of 7)
  const weeks: ContribDay[][] = []
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7))
  const levelColor = (l: number) =>
    l === 0
      ? 'color-mix(in oklab, var(--fg-dim) 18%, transparent)'
      : `color-mix(in oklab, var(--accent) ${l * 22 + 15}%, transparent)`

  return (
    <div className="overflow-x-auto pb-1">
      <div className="flex gap-[3px]">
        {weeks.map((w, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {w.map((d) => (
              <span
                key={d.date}
                title={`${d.count} on ${d.date}`}
                className="h-[9px] w-[9px] rounded-[2px]"
                style={{ background: levelColor(d.level) }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function GitHub() {
  const gh = useGithub()

  return (
    <section id="github" className="section-shell relative scroll-mt-24 py-28 md:py-36">
      <SectionHeader
        index="07"
        eyebrow="Open source"
        title={['Built in', 'the open.']}
        className="mb-14"
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex min-w-0 flex-col gap-6 rounded-3xl border p-6 md:p-8" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center justify-between">
            <a
              href={`https://github.com/${USER}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[color:var(--fg)]"
            >
              <Github size={18} /> <span className="font-mono text-sm">@{USER}</span>
            </a>
            {gh.contribTotal > 0 && (
              <span className="font-mono text-xs text-[color:var(--fg-dim)]">
                {gh.contribTotal.toLocaleString()} contributions · past year
              </span>
            )}
          </div>

          {gh.loading ? (
            <div className="h-[92px] animate-pulse rounded-xl" style={{ background: 'var(--color-elevated)' }} />
          ) : gh.contributions.length > 0 ? (
            <Heatmap days={gh.contributions} />
          ) : (
            <p className="text-sm text-[color:var(--fg-dim)]">
              Live contribution data is rate limited right now. Explore the repositories directly on GitHub.
            </p>
          )}

          {gh.languages.length > 0 && (
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {gh.languages.map((l) => (
                <span key={l} className="flex items-center gap-1.5 text-xs text-[color:var(--fg-muted)]">
                  <Circle size={9} fill={langColor[l] ?? 'var(--accent)'} stroke="none" />
                  {l}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          {gh.repos.length > 0
            ? gh.repos.map((r, i) => (
                <Reveal
                  key={r.name}
                  delay={i * 0.05}
                  className="group rounded-2xl border p-4 transition-colors hover:border-[color:var(--border-strong)]"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <a href={r.html_url} target="_blank" rel="noreferrer" className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate font-mono text-sm text-[color:var(--fg)]">{r.name}</span>
                      <span className="flex shrink-0 items-center gap-3 text-xs text-[color:var(--fg-dim)]">
                        <span className="flex items-center gap-1">
                          <Star size={12} /> {r.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork size={12} /> {r.forks_count}
                        </span>
                      </span>
                    </div>
                    {r.description && (
                      <p className="line-clamp-2 text-xs text-[color:var(--fg-muted)]">{r.description}</p>
                    )}
                    {r.language && (
                      <span className="mt-1 flex items-center gap-1.5 text-[11px] text-[color:var(--fg-dim)]">
                        <Circle size={8} fill={langColor[r.language] ?? 'var(--accent)'} stroke="none" />
                        {r.language}
                      </span>
                    )}
                  </a>
                </Reveal>
              ))
            : !gh.loading && (
                <a
                  href={`https://github.com/${USER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-full min-h-40 items-center justify-center rounded-2xl border text-sm text-[color:var(--fg-muted)]"
                  style={{ borderColor: 'var(--border)' }}
                >
                  View repositories on GitHub →
                </a>
              )}
        </div>
      </div>
    </section>
  )
}
