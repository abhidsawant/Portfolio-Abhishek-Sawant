import { useEffect, useState } from 'react'
import { FaEnvelope, FaPhoneAlt, FaLinkedinIn, FaGithub, FaFileDownload, FaRegCopy, FaCheck } from 'react-icons/fa'
import './Contact.css'

const FORMSPREE_URL = 'https://formspree.io/f/xwvjgzko'
const EMAIL = 'abhisheksawant732003@gmail.com'

const links = [
  { icon: <FaPhoneAlt />, text: '+91-8767570884', href: 'tel:+918767570884' },
  { icon: <FaLinkedinIn />, text: 'linkedin.com/in/abhishek-dhanaji-sawant', href: 'https://linkedin.com/in/abhishek-dhanaji-sawant-933639241', external: true },
  { icon: <FaGithub />, text: 'github.com/abhidsawant', href: 'https://github.com/abhidsawant', external: true },
  { icon: <FaFileDownload />, text: 'Download Resume', href: '/Abhishek_Sawant_Web_Developer.pdf', download: true, resume: true },
]

const emptyForm = { name: '', email: '', message: '', _gotcha: '' }

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(t)
  }, [copied])

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    if (status === 'error') setStatus('idle')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm(emptyForm)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section contact-bg">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>

        <div className="contact-grid">
          {/* ── Left: intro + contact rows ── */}
          <div className="contact-info">
            <span className="contact-avail">
              <span className="contact-avail-dot" aria-hidden="true" />
              Open to new opportunities
            </span>

            <p className="contact-intro">
              I’m open to full-time roles, freelance projects and exciting collaborations.
              Drop a message and I’ll get back to you promptly.
            </p>

            <ul className="contact-list">
              <li className="contact-row">
                <a href={`mailto:${EMAIL}`} className="contact-link">
                  <span className="contact-icon"><FaEnvelope /></span>
                  <span className="contact-text">{EMAIL}</span>
                </a>
                <button type="button" className="contact-copy" onClick={copyEmail} aria-label="Copy email address">
                  {copied ? <><FaCheck /> Copied</> : <><FaRegCopy /> Copy</>}
                </button>
              </li>

              {links.map(l => (
                <li className="contact-row" key={l.text}>
                  <a
                    href={l.href}
                    className={`contact-link ${l.resume ? 'contact-resume' : ''}`}
                    {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    {...(l.download ? { download: true } : {})}
                  >
                    <span className="contact-icon">{l.icon}</span>
                    <span className="contact-text">{l.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Right: form (open fields, no card) ── */}
          {status === 'success' ? (
            <div className="form-done" role="status">
              <h3>Message sent</h3>
              <p>Thanks for reaching out. I’ll get back to you soon.</p>
              <button type="button" className="form-again" onClick={() => setStatus('idle')}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <fieldset className="form-fields" disabled={status === 'loading'}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" required value={form.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" placeholder="your@email.com" required value={form.email} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={5} placeholder="Tell me about the role or project..." required value={form.message} onChange={handleChange} />
                </div>

                {/* Honeypot: hidden from people, bots fill it in and Formspree drops the submission */}
                <input
                  className="form-hp"
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={form._gotcha}
                  onChange={handleChange}
                />

                <button type="submit" className="btn-primary form-submit" disabled={status === 'loading'}>
                  {status === 'loading' ? 'Sending...' : 'Send Message →'}
                </button>
              </fieldset>

              {status === 'error' && (
                <p className="form-error" role="alert">
                  Something went wrong. Please try again, or email me directly at {EMAIL}.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}