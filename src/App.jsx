
import { lazy, Suspense, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  Sparkles,
  Trophy,
  GraduationCap,
  MapPin,
  Terminal,
  Layers3,
  GitBranch,
  Users,
} from 'lucide-react'

import './App.css'

const CarScene = lazy(() => import('./CarScene.jsx'))

const githubUrl = 'https://github.com/divyanshtomar2006-prog'
const linkedinUrl = 'https://www.linkedin.com/in/divyansh-tomar-a6967b388/'

const projects = [
  {
    number: '01',
    category: 'AI DEVELOPMENT',
    name: 'PromptForge',
    description:
      'An AI prompt engineering and evaluation platform designed to run prompts, explore model responses and build better AI workflows.',
    technologies: ['Python', 'FastAPI', 'Google Gemini'],
    icon: Sparkles,
    url: 'https://github.com/divyanshtomar2006-prog/promptforge',
  },
  {
    number: '02',
    category: 'PYTHON DEVELOPMENT',
    name: 'AI Study Assistant',
    description:
      'A Python-based AI study companion featuring notes generation, practice questions, quizzes, saved notes and progress tracking.',
    technologies: ['Python', 'AI', 'CLI'],
    icon: Terminal,
    url: 'https://github.com/divyanshtomar2006-prog/ai-study-assistant',
  },
]

const skillGroups = [
  {
    title: 'Programming',
    icon: Code2,
    skills: ['Python', 'JavaScript'],
  },
  {
    title: 'Development',
    icon: Layers3,
    skills: ['React', 'FastAPI', 'REST APIs'],
  },
  {
    title: 'AI & Tools',
    icon: Sparkles,
    skills: ['Prompt Engineering', 'Google Gemini', 'Git & GitHub'],
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const navigation = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Projects', '#projects'],
    ['Skills', '#skills'],
    ['Contact', '#contact'],
  ]

  return (
    <main className="portfolio">
      {/* NAVIGATION */}
      <nav className="navbar">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Divyansh Tomar home"
        >
          D<span>.</span>T
        </a>

        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {navigation.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </div>

        <a
          className="nav-cta"
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitBranch size={15} />
          GitHub
          <ArrowUpRight size={14} />
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* HERO */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            OPEN TO OPPORTUNITIES
          </div>

          <p className="eyebrow">HELLO, I'M DIVYANSH TOMAR</p>

          <h1>
            Building
            <br />
            <span>Intelligence.</span>
            <br />
            Creating
            <br />
            Experiences.
          </h1>

          <p className="hero-description">
            AI Developer and Computer Science student exploring artificial
            intelligence, software engineering and creative technology.
            Turning ideas into useful digital experiences.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore my work <ArrowUpRight size={16} />
            </a>

            <a href="#about" className="secondary-button">
              Discover more <ArrowDown size={15} />
            </a>
          </div>

          <div className="social-links">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
            >
              <GitBranch size={19} />
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile"
            >
              <Users size={19} />
            </a>
          </div>
        </div>

        {/* EXISTING 3D SCENE — LEFT UNCHANGED */}
        <div className="hero-visual">
          <div className="visual-label">
            <span>01 / INTERACTIVE WORLD</span>
            <span>DRAG TO EXPLORE</span>
          </div>

          <Suspense
            fallback={
              <div
                className="scene-loading"
                aria-label="Loading 3D experience"
              >
                <span>LOADING EXPERIENCE...</span>
              </div>
            }
          >
            <CarScene />
          </Suspense>

          <div className="visual-bottom">
            <span>↔</span>
            <span>AN EXPERIENCE IN MOTION</span>
          </div>
        </div>

        <div className="hero-index">PORTFOLIO / 2026</div>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip" aria-label="Quick introduction">
        <span>
          <MapPin size={13} /> GWALIOR, INDIA
        </span>

        <span>
          <GraduationCap size={14} /> B.TECH COMPUTER SCIENCE · 2028
        </span>

        <span>AI · SOFTWARE · CREATIVE TECH</span>
      </section>

      {/* ABOUT */}
      <section className="about-section section-shell" id="about">
        <div className="section-heading">
          <p className="eyebrow">02 / A LITTLE ABOUT ME</p>

          <h2>
            Curious by nature.
            <br />
            <span>Driven by creation.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p className="about-lead">
              I'm a Computer Science student interested in building things
              with code and exploring what AI can make possible.
            </p>

            <p>
              My work so far has focused on Python development, AI-powered
              applications and prompt engineering. I enjoy taking an idea,
              breaking it into smaller problems and turning it into something
              people can actually use.
            </p>

            <p>
              I'm continuously learning, experimenting with new tools and
              developing projects that help me grow as an engineer.
            </p>

            <a
              className="text-link"
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              More about my journey <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="about-details">
            <div className="detail-row">
              <span>LOCATION</span>
              <strong>Gwalior, India</strong>
            </div>

            <div className="detail-row">
              <span>EDUCATION</span>
              <strong>B.Tech · Computer Science</strong>
            </div>

            <div className="detail-row">
              <span>INSTITUTION</span>
              <strong>ITM Universe</strong>
            </div>

            <div className="detail-row">
              <span>GRADUATION</span>
              <strong>2028</strong>
            </div>

            <div className="detail-row">
              <span>AREAS OF INTEREST</span>
              <strong>AI · Software · Product Building</strong>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects-section section-shell" id="projects">
        <div className="section-heading">
          <p className="eyebrow">03 / SELECTED WORK</p>

          <h2>
            Ideas into <span>reality.</span>
          </h2>

          <p className="section-description">
            A selection of projects I've been building while exploring
            artificial intelligence and software development.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const ProjectIcon = project.icon

            return (
              <article className="project-card" key={project.number}>
                <div className="project-card-top">
                  <span>
                    {project.number} / {project.category}
                  </span>

                  <ProjectIcon size={22} strokeWidth={1.5} />
                </div>

                <div className="project-card-content">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>

                <div className="tech-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <a
                  className="project-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.name} GitHub repository`}
                >
                  View project on GitHub <ArrowUpRight size={16} />
                </a>
              </article>
            )
          })}
        </div>

        <a
          className="all-projects-link"
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore my GitHub profile <ArrowUpRight size={16} />
        </a>
      </section>

      {/* SKILLS */}
      <section className="skills-section" id="skills">
        <div className="section-shell">
          <div className="section-heading">
            <p className="eyebrow">04 / THE TOOLKIT</p>

            <h2>
              Technologies I <span>work with.</span>
            </h2>

            <p className="section-description">
              Tools and technologies I'm learning and using to bring ideas
              to life.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const GroupIcon = group.icon

              return (
                <div className="skill-card" key={group.title}>
                  <div className="skill-card-heading">
                    <GroupIcon size={20} />
                    <h3>{group.title}</h3>
                  </div>

                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section
        className="achievements-section section-shell"
        id="achievements"
      >
        <div className="section-heading">
          <p className="eyebrow">05 / MILESTONES</p>

          <h2>
            Progress worth <span>remembering.</span>
          </h2>
        </div>

        <div className="achievement-card">
          <div className="achievement-icon">
            <Trophy size={25} />
          </div>

          <div className="achievement-content">
            <span>HACKATHON / GAME DEVELOPMENT</span>

            <h3>Game Development Hackathon Winner</h3>

            <p>
              Recognized for a game development project and the work
              involved in bringing the idea to life.
            </p>
          </div>

          <span className="achievement-mark">01</span>
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact">
        <div className="footer-main">
          <p className="eyebrow">06 / LET'S CONNECT</p>

          <h2>
            Have an idea?
            <br />
            Let's build <span>something meaningful.</span>
          </h2>

          <p className="footer-description">
            Interested in AI, software development or building something
            together? Feel free to connect.
          </p>

          <div className="footer-actions">
            <a
              className="primary-button"
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn <ArrowUpRight size={16} />
            </a>

            <a
              className="secondary-button"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitBranch size={16} /> GitHub
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <a className="brand footer-brand" href="#home">
            D<span>.</span>T
          </a>

          <span>© {new Date().getFullYear()} DIVYANSH TOMAR</span>

          <span>BUILT WITH CURIOSITY.</span>

          <a className="back-to-top" href="#home" aria-label="Back to top">
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </main>
  )
}

export default App
