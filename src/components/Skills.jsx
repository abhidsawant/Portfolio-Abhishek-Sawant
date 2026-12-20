import { useState } from 'react'
import useInView from '../hooks/useInView'
import {
  SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiRedux, SiNodedotjs, SiExpress,
  SiMaterialdesign, SiTailwindcss, SiBootstrap, SiHtml5, SiCss,
  SiWebpack, SiGit, SiGithub,
  SiJest, SiMysql, SiPostgresql, SiMongodb,
  SiDocker, SiVercel, SiSwagger, SiPostman,
  SiAnthropic,
} from 'react-icons/si'
import { TbAtom2 } from 'react-icons/tb'
import { FaMobileAlt, FaCode, FaPalette, FaTools, FaFlask, FaDatabase, FaRobot, FaBrain, FaGlobe, FaCloud } from 'react-icons/fa'
import './Skills.css'

const skillIcons = {
  'JavaScript (ES6+)': <SiJavascript />,
  'TypeScript': <SiTypescript />,
  'React.js': <SiReact />,
  'Next.js': <SiNextdotjs />,
  'React Native': <FaMobileAlt />,
  'React Hooks': <SiReact />,
  'Redux': <SiRedux />,
  'Node.js': <SiNodedotjs />,
  'Express.js': <SiExpress />,
  'Material UI': <SiMaterialdesign />,
  'Tailwind CSS': <SiTailwindcss />,
  'Bootstrap': <SiBootstrap />,
  'HTML5': <SiHtml5 />,
  'CSS3': <SiCss />,
  'Webpack': <SiWebpack />,
  'Git': <SiGit />,
  'GitHub': <SiGithub />,
  'Jest': <SiJest />,
  'MySQL': <SiMysql />,
  'PostgreSQL': <SiPostgresql />,
  'MongoDB': <SiMongodb />,
  'Claude AI': <SiAnthropic />,
  'Codex': <FaBrain />,
  'GitHub Copilot': <SiGithub />,
  'Zustand': <TbAtom2 />,
  'React Query': <SiReact />,
  'React Hook Form': <SiReact />,
  'Yup': <FaCode />,
  'shadcn/ui': <FaPalette />,
  'i18n': <FaGlobe />,
  'Swagger': <SiSwagger />,
  'Postman': <SiPostman />,
  'Docker': <SiDocker />,
  'AWS (EC2, S3)': <FaCloud />,
  'Vercel': <SiVercel />,
  'React Testing Library': <SiReact />,
}

const skillDocs = {
  'JavaScript (ES6+)': 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  'TypeScript': 'https://www.typescriptlang.org/docs/',
  'React.js': 'https://react.dev',
  'Next.js': 'https://nextjs.org/docs',
  'React Native': 'https://reactnative.dev/docs/getting-started',
  'React Hooks': 'https://react.dev/reference/react',
  'Redux': 'https://redux.js.org/introduction/getting-started',
  'Node.js': 'https://nodejs.org/en/docs',
  'Express.js': 'https://expressjs.com/en/starter/installing.html',
  'Material UI': 'https://mui.com/material-ui/getting-started/',
  'Tailwind CSS': 'https://tailwindcss.com/docs',
  'Bootstrap': 'https://getbootstrap.com/docs',
  'Ag-Grid React': 'https://www.ag-grid.com/react-data-grid/',
  'HTML5': 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  'CSS3': 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  'Responsive Design': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design',
  'Webpack': 'https://webpack.js.org/concepts/',
  'Code Splitting': 'https://webpack.js.org/guides/code-splitting/',
  'Tree Shaking': 'https://webpack.js.org/guides/tree-shaking/',
  'Git': 'https://git-scm.com/doc',
  'GitHub': 'https://docs.github.com',
  'REST APIs': 'https://developer.mozilla.org/en-US/docs/Glossary/REST',
  'CI/CD': 'https://docs.github.com/en/actions',
  'Jest': 'https://jestjs.io/docs/getting-started',
  'Agile/Scrum': 'https://www.scrum.org/resources/what-scrum-module',
  'Code Reviews': 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews',
  'Cross-browser Compatibility': 'https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Cross_browser_testing',
  'MySQL': 'https://dev.mysql.com/doc/',
  'PostgreSQL': 'https://www.postgresql.org/docs/',
  'MongoDB': 'https://www.mongodb.com/docs/',
  'Claude AI': 'https://docs.anthropic.com',
  'Codex': 'https://platform.openai.com/docs/guides/code',
  'GitHub Copilot': 'https://docs.github.com/en/copilot',
  'Zustand': 'https://zustand.docs.pmnd.rs',
  'React Query': 'https://tanstack.com/query/latest',
  'React Hook Form': 'https://react-hook-form.com',
  'Yup': 'https://github.com/jquense/yup',
  'shadcn/ui': 'https://ui.shadcn.com',
  'i18n': 'https://www.i18next.com',
  'Swagger': 'https://swagger.io/docs/',
  'Postman': 'https://learning.postman.com/docs/getting-started/introduction/',
  'Docker': 'https://docs.docker.com',
  'AWS (EC2, S3)': 'https://docs.aws.amazon.com',
  'Vercel': 'https://vercel.com/docs',
  'React Testing Library': 'https://testing-library.com/docs/react-testing-library/intro/',
}

const groups = [
  {
    title: 'Languages & Frameworks',
    icon: <FaCode />,
    color: '#7c6aff',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'React.js', 'Next.js', 'React Native', 'React Hooks', 'Redux', 'Zustand', 'React Query', 'React Hook Form', 'Yup', 'Node.js', 'Express.js'],
  },
  {
    title: 'UI & Styling',
    icon: <FaPalette />,
    color: '#a78bfa',
    skills: ['Material UI', 'Tailwind CSS', 'shadcn/ui', 'Bootstrap', 'Ag-Grid React', 'HTML5', 'CSS3', 'Responsive Design', 'i18n'],
  },
  {
    title: 'Performance & Tooling',
    icon: <FaTools />,
    color: '#34d399',
    skills: ['Webpack', 'Code Splitting', 'Tree Shaking', 'Git', 'GitHub', 'REST APIs', 'Swagger', 'Postman', 'CI/CD', 'Docker', 'AWS (EC2, S3)', 'Vercel'],
  },
  {
    title: 'Testing & Methodology',
    icon: <FaFlask />,
    color: '#f59e0b',
    skills: ['Jest', 'React Testing Library', 'Agile/Scrum', 'Code Reviews', 'Cross-browser Compatibility'],
  },
  {
    title: 'Databases',
    icon: <FaDatabase />,
    color: '#38bdf8',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'AI Coding Tools',
    icon: <FaRobot />,
    color: '#f472b6',
    skills: ['Claude AI', 'Codex', 'GitHub Copilot'],
  },
]

function TreeNode({ group, inView, i, isLast }) {
  // Change to useState(i === 0) to have the first category open by default
  const [open, setOpen] = useState(false)
  const panelId = `skills-panel-${i}`

  return (
    <div
      className={`tree-node reveal ${inView ? 'visible' : ''} ${open ? 'open' : ''}`}
      style={{ transitionDelay: `${i * 0.1}s`, '--group-color': group.color }}
    >
      {/* vertical spine */}
      <div className="tree-spine">
        <div className="tree-dot" style={{ background: group.color, boxShadow: `0 0 8px ${group.color}` }} />
        {!isLast && <div className="tree-line" style={{ borderColor: group.color }} />}
      </div>

      <div className="tree-content">
        {/* Group header */}
        <button
          className="tree-header"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls={panelId}
        >
          <span className="category-icon" style={{ color: group.color }}>{group.icon}</span>
          <span className="tree-title">{group.title}</span>
          <span className="skill-count-badge" style={{ background: group.color }}>{group.skills.length}</span>
          <span className="tree-chevron" style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)' }}>▶</span>
        </button>

        {/* Skills: horizontal wrapping row, animated open/close */}
        <div className="tree-leaves-wrap" id={panelId} inert={!open}>
          <div className="tree-leaves">
            <div className="tree-leaves-inner">
              {group.skills.map((s, j) => (
                <a
                  key={s}
                  href={skillDocs[s]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tag skill-tag"
                  style={{ '--j': j }}
                >
                  {skillIcons[s] && <span className="skill-icon">{skillIcons[s]}</span>}
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView()

  return (
    <section id="skills" className="section skills-bg" ref={ref}>
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="tree-root">
          {groups.map((g, i) => (
            <TreeNode key={g.title} group={g} inView={inView} i={i} isLast={i === groups.length - 1} />
          ))}
        </div>
      </div>
    </section>
  )
}