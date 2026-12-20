import useInView from '../hooks/useInView'
import useCounter from '../hooks/useCounter'
import './About.css'

// Ordered by impact: lead with results, end with tenure
const stats = [
  { value: '70+', label: 'Bugs Resolved' },
  { value: '12+', label: 'Major User Stories' },
  { value: '2', label: 'Global Pharma Clients' },
  { value: '1+', label: 'Year Experience' },
]

const facts = [
  { label: 'Role', value: 'React.js & MERN Stack Developer' },
  { label: 'Company', value: 'Saama Technologies, Pune' },
  { label: 'Domain', value: 'Clinical data platforms for Pfizer and Jazz Pharma' },
  { label: 'Recognition', value: 'Q1 2026 Spot Award, Best Performance (BRAIN team)' },
]

function Stat({ value, label, delay, inView }) {
  const [countRef, count] = useCounter(value)

  return (
    <div
      ref={countRef}
      className={`about-stat reveal-scale ${inView ? 'visible' : ''}`}
      style={{ transitionDelay: delay }}
    >
      <span className="stat-value" aria-label={value}>
        <span aria-hidden="true">{count}</span>
      </span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className={`about-grid reveal ${inView ? 'visible' : ''}`}>
          <div className="about-main">
            <p className="about-lead">
              I build fast, reliable frontends for{' '}
              <span className="about-grad">clinical data platforms</span> in the
              pharmaceutical domain.
            </p>

            <div className="about-text">
              <p>
                I’m a <strong className="highlight">React.js &amp; MERN Stack Developer</strong>{' '}
                with 1+ year of professional experience building scalable,
                high-performance frontend applications. My core expertise includes React,
                JavaScript, Redux, React Hooks, AG-Grid, REST APIs and Webpack, along with
                hands-on knowledge of the MERN stack: MongoDB, Express.js, React and Node.js.
              </p>

              <p>
                I enjoy building clean, reusable interfaces and full-stack applications,
                solving complex engineering problems and improving application performance.
                At Saama Technologies, I was recognized with the{' '}
                <strong className="highlight">Q1 2026 Spot Award for Best Performance</strong>{' '}
                as part of the BRAIN team.
              </p>
            </div>
          </div>

          <dl className="about-facts">
            {facts.map(f => (
              <div className="about-fact" key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="about-stats">
          {stats.map((s, i) => (
            <Stat
              key={s.label}
              value={s.value}
              label={s.label}
              delay={`${0.2 + i * 0.1}s`}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}