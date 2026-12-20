import useInView from '../hooks/useInView'
import './Education.css'

export default function Education() {
  const [ref, inView] = useInView()

  return (
    <section id="education" className="section" ref={ref}>
      <div className="container">
        <h2 className="section-title">Education</h2>

        <article className={`edu-row reveal ${inView ? 'visible' : ''}`}>
          <div className="edu-when">
            <time className="edu-year" dateTime="2025">2025</time>
            <span className="edu-when-label">Graduated</span>
          </div>

          <div className="edu-what">
            <h3 className="edu-degree">
              Bachelor of Engineering
              <span className="edu-field">Computer Engineering</span>
            </h3>
            <p className="edu-school">
              International Institute of Information Technology
              <span className="edu-place">Pune, India</span>
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}