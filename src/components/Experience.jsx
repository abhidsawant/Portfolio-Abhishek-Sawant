import { useState } from 'react'
import useInView from '../hooks/useInView'
import './Experience.css'

const jobs = [
  {
    role: 'Associate Software Engineer',
    company: 'Saama Technologies Pvt. Ltd.',
    location: 'Pune, India',
    period: 'Oct 2025 – Present',
    award: 'Spot Award — Best Performance, Q1 2026',
    stack: 'JavaScript (ES6+) · TypeScript · React.js · Redux · Material UI · Ag-Grid · Webpack · REST API',
    points: [
      'Architecting and maintaining the frontend of SIGMA/Brain, a clinical data platform serving Pfizer and Jazz Pharma.',
      'Engineered complex React components using Hooks (useState, useEffect, useMemo, useCallback) for the Specifications Module.',
      'Built highly interactive dashboards using Ag-Grid React managing large-scale clinical datasets at 60fps.',
      'Implemented Redux-based global state management to synchronize patient data across Phase I–IV clinical trials.',
      'Delivered 18+ major user stories involving complex UI logic for clinical trial phase management.',
      'Resolved 90+ high-priority production bug tickets impacting Pfizer and Jazz Pharma submission timelines.',
      'Architected Webpack config with code-splitting and asset optimization, reducing initial bundle size significantly.',
    ],
  },
  {
    role: 'Trainee – Frontend Developer',
    company: 'Saama Technologies Pvt. Ltd.',
    location: 'Pune, India',
    period: 'Mar 2025 – Sep 2025',
    stack: 'JavaScript · HTML5 · CSS3 · React.js · React Hooks · Material UI · Redux · Git',
    points: [
      'Built reusable React functional components using Hooks to refactor legacy code, improving maintainability.',
      'Translated Figma wireframes into responsive, pixel-perfect interfaces using Material UI.',
      'Integrated REST APIs to dynamically fetch and display real-time data with loading states and error boundaries.',
      'Participated in code reviews and maintained high standards using Git-based version control.',
    ],
  },
]

function AccordionItem({ job, isOpen, onToggle, isLast }) {
  return (
    <div className={`exp-item${isOpen ? ' open' : ''}${isLast ? ' last' : ''}`}>
      <div
        className="exp-trigger"
        onClick={onToggle}
        onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle())}
        tabIndex={0}
        role="button"
        aria-expanded={isOpen}
      >
        <div className="exp-trigger-left">
          <h3 className="exp-role">{job.role}</h3>
          <span className="exp-company">{job.company} · {job.location}</span>
        </div>
        <div className="exp-trigger-right">
          {job.award && <span className="exp-award">🏆 {job.award}</span>}
          <span className="exp-period">{job.period}</span>
          <span className="exp-chevron" aria-hidden="true">▶</span>
        </div>
      </div>
      <div className="exp-body">
        <div className="exp-inner">
          <p className="exp-stack">{job.stack}</p>
          <ul className="exp-points">
            {job.points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  const [ref, inView] = useInView()
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="experience" className="section" ref={ref}>
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className={`exp-accordion reveal ${inView ? 'visible' : ''}`}>
          {jobs.map((job, i) => (
            <AccordionItem
              key={i}
              job={job}
              isOpen={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
              isLast={i === jobs.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
