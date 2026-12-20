import { useEffect, useRef, useState } from 'react'
import { SiGithub } from 'react-icons/si'
import useInView from '../hooks/useInView'
import './GitHub.css'

const USERNAME = 'abhidsawant'
const CACHE_KEY = `gh-data-${USERNAME}`
const CACHE_MS = 10 * 60 * 1000 // 10 min, protects the 60 req/hour unauthenticated limit

const LANG_COLORS = {
  JavaScript: '#f7df1e', TypeScript: '#3178c6', Python: '#3572A5',
  HTML: '#e34c26', CSS: '#563d7c', Shell: '#89e051',
  default: '#7c6aff',
}
const colorFor = lang => LANG_COLORS[lang] || LANG_COLORS.default

/* ───────── helpers ───────── */

function timeAgo(dateStr) {
  if (!dateStr) return ''
  const days = Math.floor((Date.now() - new Date(dateStr)) / 86400000)
  if (days <= 0) return 'today'
  if (days === 1) return '1 day ago'
  if (days < 30) return `${days} days ago`
  const months = Math.floor(days / 30)
  if (months === 1) return '1 month ago'
  if (months < 12) return `${months} months ago`
  return `${Math.floor(months / 12)}y ago`
}

async function getJson(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json()
}

function loadCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const { t, d } = JSON.parse(raw)
    return Date.now() - t < CACHE_MS ? d : null
  } catch { return null }
}
function saveCache(d) {
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), d })) } catch { /* ignore */ }
}

// group the flat day list into Sunday-first week columns
function buildWeeks(days) {
  const weeks = []
  let week = []
  const pad = new Date(`${days[0].date}T00:00:00`).getDay()
  for (let i = 0; i < pad; i++) week.push(null)
  days.forEach(d => {
    week.push(d)
    if (week.length === 7) { weeks.push(week); week = [] }
  })
  if (week.length) weeks.push(week)
  return weeks
}

function getStreaks(days) {
  let longest = 0
  let run = 0
  days.forEach(d => {
    if (d.count > 0) { run++; longest = Math.max(longest, run) } else run = 0
  })
  let current = 0
  let i = days.length - 1
  if (i >= 0 && days[i].count === 0) i-- // today may not have a commit yet
  while (i >= 0 && days[i].count > 0) { current++; i-- }
  return { longest, current }
}

/* ───────── contribution calendar (real data) ───────── */

function Contributions({ contrib, inView }) {
  const scrollRef = useRef(null)
  const days = contrib.contributions
  const weeks = buildWeeks(days)
  const total = contrib.total?.lastYear ?? days.reduce((a, d) => a + d.count, 0)
  const { longest, current } = getStreaks(days)

  // month labels: first week where the month changes
  let labels = []
  let lastMonth = -1
  weeks.forEach((week, w) => {
    const first = week.find(Boolean)
    const m = new Date(`${first.date}T00:00:00`).getMonth()
    if (m !== lastMonth) {
      labels.push({ w, text: new Date(`${first.date}T00:00:00`).toLocaleString('default', { month: 'short' }) })
      lastMonth = m
    }
  })
  if (labels.length > 1 && labels[1].w - labels[0].w < 3) labels = labels.slice(1)
  const labelAt = Object.fromEntries(labels.map(l => [l.w, l.text]))

  // start scrolled to the most recent weeks on small screens
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollLeft = el.scrollWidth
  }, [])

  const stats = [
    { value: total.toLocaleString(), label: 'Contributions in the last year' },
    { value: longest, label: 'Longest streak (days)' },
    { value: current, label: 'Current streak (days)' },
  ]

  return (
    <div className={`gh-block reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
      <h3 className="gh-label">Contribution activity</h3>

      <div className="gh-contrib-stats">
        {stats.map(s => (
          <div key={s.label} className="gh-big-stat">
            <span className="gh-big-value">{s.value}</span>
            <span className="gh-big-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="gh-heat-scroll" ref={scrollRef}>
        <div className="gh-heat" role="img" aria-label={`${total} contributions in the last year`}>
          <div className="gh-heat-days" aria-hidden="true">
            <span />
            {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((d, i) => <span key={i}>{d}</span>)}
          </div>
          {weeks.map((week, w) => (
            <div key={w} className="gh-heat-week" style={{ '--w': w }}>
              <span className="gh-heat-month" aria-hidden="true">{labelAt[w] || ''}</span>
              {week.map((d, i) =>
                d ? (
                  <span
                    key={i}
                    className={`gh-cell gh-cell-${d.level} ${inView ? 'gh-cell-in' : ''}`}
                    title={`${d.count} contribution${d.count === 1 ? '' : 's'} on ${new Date(`${d.date}T00:00:00`).toLocaleDateString('default', { month: 'short', day: 'numeric', year: 'numeric' })}`}
                  />
                ) : <span key={i} className="gh-cell gh-cell-empty" />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="gh-heat-foot">
        <span className="gh-source">Data: GitHub contribution calendar</span>
        <span className="gh-legend" aria-hidden="true">
          Less
          {[0, 1, 2, 3, 4].map(l => <span key={l} className={`gh-cell gh-cell-${l}`} />)}
          More
        </span>
      </div>
    </div>
  )
}

/* ───────── languages (stacked bar) ───────── */

function Languages({ repos, inView }) {
  const counts = {}
  repos.forEach(r => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1 })
  const total = Object.values(counts).reduce((a, b) => a + b, 0)
  if (total === 0) return null

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6)
  const shown = sorted.reduce((a, [, c]) => a + c, 0)

  return (
    <div className={`gh-block reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '0.15s' }}>
      <h3 className="gh-label">Languages by repository</h3>
      <div
        className="gh-langbar"
        role="img"
        aria-label={sorted.map(([l, c]) => `${l} ${Math.round((c / total) * 100)}%`).join(', ')}
      >
        {sorted.map(([lang, count]) => (
          <span key={lang} style={{ flexGrow: count, background: colorFor(lang) }} />
        ))}
      </div>
      <ul className="gh-langlist">
        {sorted.map(([lang, count]) => (
          <li key={lang}>
            <span className="gh-lang-dot" style={{ background: colorFor(lang) }} />
            <span className="gh-lang-name">{lang}</span>
            <span className="gh-lang-pct">{Math.round((count / shown) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ───────── repositories (filter, sort, expand) ───────── */

const PREVIEW_COUNT = 6

// Product-Management_UI -> Product Management UI (real name stays in the link title)
const prettyName = name => name.replace(/[-_]+/g, ' ')

function RepoList({ repos, inView }) {
  const [sort, setSort] = useState('recent') // recent | stars
  const [lang, setLang] = useState('All')
  const [expanded, setExpanded] = useState(false)

  // top 5 languages by repo count
  const counts = {}
  repos.forEach(r => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1 })
  const langs = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([l]) => l)
  const hasStars = repos.some(r => r.stargazers_count >= 2)

  const filtered = repos.filter(r => lang === 'All' || r.language === lang)
  const sorted = [...filtered].sort((a, b) =>
    sort === 'stars'
      ? b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at)
      : new Date(b.pushed_at) - new Date(a.pushed_at)
  )
  const visible = expanded ? sorted : sorted.slice(0, PREVIEW_COUNT)
  const hidden = sorted.length - visible.length

  const pick = fn => v => { fn(v); setExpanded(false) }

  return (
    <div className={`gh-block reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
      <div className="gh-repo-head">
        <h3 className="gh-label">Recently active repositories</h3>
        {hasStars && (
        <div className="gh-sort" role="group" aria-label="Sort repositories">
          {[['recent', 'Recent'], ['stars', 'Most starred']].map(([key, text]) => (
            <button key={key} type="button" aria-pressed={sort === key} onClick={() => pick(setSort)(key)}>
              {text}
            </button>
          ))}
        </div>
        )}
      </div>

      {langs.length > 1 && (
        <div className="gh-chips" role="group" aria-label="Filter by language">
          {['All', ...langs].map(l => (
            <button
              key={l}
              type="button"
              className="gh-chip"
              aria-pressed={lang === l}
              onClick={() => pick(setLang)(l)}
            >
              {l !== 'All' && <span className="gh-lang-dot" style={{ background: colorFor(l) }} />}
              {l}
            </button>
          ))}
        </div>
      )}

      <ul className="gh-repo-list">
        {visible.map(repo => {
          const days = Math.floor((Date.now() - new Date(repo.pushed_at)) / 86400000)
          const isActive = days <= 30
          const live = /^https?:\/\//.test(repo.homepage || '') ? repo.homepage : null
          const topics = (repo.topics || []).slice(0, 4)

          return (
            <li key={repo.id} className="gh-repo-row">
              <div className="gh-repo-main">
                <div className="gh-repo-titleline">
                  <a href={repo.html_url} target="_blank" rel="noreferrer" className="gh-repo-name" title={repo.name}>
                    {prettyName(repo.name)}
                  </a>
                  {isActive && (
                    <span className="gh-active-dot" role="img" title="Pushed in the last 30 days" aria-label="Recently active" />
                  )}
                </div>
                {topics.length > 0 && (
                  <span className="gh-topics">
                    {topics.map(t => <span key={t} className="gh-topic">{t}</span>)}
                  </span>
                )}
              </div>

              <span className="gh-repo-lang">
                {repo.language && (
                  <>
                    <span className="gh-lang-dot" style={{ background: colorFor(repo.language) }} />
                    {repo.language}
                  </>
                )}
                {repo.stargazers_count >= 2 && <span className="gh-repo-stars">★ {repo.stargazers_count}</span>}
              </span>

              <span
                className="gh-repo-updated"
                title={new Date(repo.pushed_at).toLocaleDateString('default', { day: 'numeric', month: 'short', year: 'numeric' })}
              >
                Updated {timeAgo(repo.pushed_at)}
              </span>

              <span className="gh-repo-live">
                {live && (
                  <a href={live} target="_blank" rel="noreferrer" className="gh-live-link">
                    Live demo ↗
                  </a>
                )}
              </span>

              <span className="gh-repo-arrow" aria-hidden="true">↗</span>
            </li>
          )
        })}
      </ul>

      {(hidden > 0 || expanded) && sorted.length > PREVIEW_COUNT && (
        <button type="button" className="gh-more" onClick={() => setExpanded(e => !e)} aria-expanded={expanded}>
          {expanded ? 'Show fewer' : `Show ${hidden} more`}
        </button>
      )}
    </div>
  )
}

/* ───────── section ───────── */

export default function GitHub() {
  const [ref, inView] = useInView()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    const cached = loadCache()
    if (cached) { setData(cached); setLoading(false); return }

    Promise.all([
      getJson(`https://api.github.com/users/${USERNAME}`),
      getJson(`https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=100`),
      // the calendar is optional: if it fails, the rest of the section still renders
      getJson(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`).catch(() => null),
    ])
      .then(([user, rawRepos, contrib]) => {
        const repos = Array.isArray(rawRepos) ? rawRepos.filter(r => !r.fork) : []
        const d = { user, repos, contrib: contrib?.contributions?.length ? contrib : null }
        if (cancelled) return
        saveCache(d)
        setData(d)
        setLoading(false)
      })
      .catch(() => { if (!cancelled) { setError(true); setLoading(false) } })

    return () => { cancelled = true }
  }, [])

  const profileUrl = `https://github.com/${USERNAME}`

  return (
    <section id="github" className="section github-bg" ref={ref}>
      <div className="container">
        <h2 className="section-title">GitHub Activity</h2>

        {loading && <p className="gh-loading" role="status">Fetching activity...</p>}
        {error && (
          <p className="gh-loading" role="status">
            Could not load GitHub data right now.{' '}
            <a href={profileUrl} target="_blank" rel="noreferrer">View my profile on GitHub ↗</a>
          </p>
        )}

        {data && (
          <>
            {/* Profile row */}
            <a
              href={profileUrl}
              target="_blank" rel="noreferrer"
              className={`gh-profile reveal ${inView ? 'visible' : ''}`}
            >
              <img src={data.user.avatar_url} alt="" className="gh-avatar" width="56" height="56" />
              <div className="gh-profile-info">
                <div className="gh-username-row">
                  <span className="gh-username">@{data.user.login}</span>
                  <span className="gh-live-badge"><span className="gh-live-dot" />Live data</span>
                </div>
                <span className="gh-joined">On GitHub since {new Date(data.user.created_at).getFullYear()}</span>
              </div>
              <div className="gh-stats">
                {[
                  { label: 'Repositories', value: data.user.public_repos },
                  { label: 'Followers', value: data.user.followers },
                  { label: 'Following', value: data.user.following },
                ].map(s => (
                  <div key={s.label} className="gh-stat">
                    <span className="gh-stat-value">{s.value}</span>
                    <span className="gh-stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
              <SiGithub className="gh-icon" aria-hidden="true" />
            </a>

            {data.contrib && <Contributions contrib={data.contrib} inView={inView} />}
            <Languages repos={data.repos} inView={inView} />

            <RepoList repos={data.repos} inView={inView} />

            <div className={`gh-cta reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
              <a href={profileUrl} target="_blank" rel="noreferrer" className="btn-outline">
                View all repositories ↗
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}