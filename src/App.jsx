import { useState } from 'react'
import pfpImage from './assets/pfp.webp'
import resumeEnglishPdf from './assets/Julian_Broniewski_CV_eng.pdf'
import resumePolishPdf from './assets/Julian_Broniewski_CV_pl.pdf'
import airbornePreview from './assets/airborne/preview.png'
import zseeimPreview from './assets/zseeim/preview.png'

const resumeVersions = [
  {
    language: 'English',
    fileName: 'Julian_Broniewski_CV_eng.pdf',
    href: resumeEnglishPdf,
  },
  {
    language: 'Polski',
    fileName: 'Julian_Broniewski_CV_pl.pdf',
    href: resumePolishPdf,
  },
]

function ResumeDownload({ footer = false }) {
  return (
    <details className={`resume-dropdown${footer ? ' resume-dropdown-footer' : ''}`}>
      <summary
        className={footer ? undefined : 'header-resume'}
        onClick={(event) => event.stopPropagation()}
      >
        <span>{footer ? 'Résumé PDF' : 'Resume'}</span>
        <span aria-hidden="true">↓</span>
      </summary>
      <div className="resume-options" aria-label="Choose a resume language">
        {resumeVersions.map(({ language, fileName, href }) => (
          <a key={fileName} href={href} download={fileName}>
            {language}
          </a>
        ))}
      </div>
    </details>
  )
}

function updateHeroOrbs(section, clientX, clientY) {
  const orbs = section.querySelector('.hero-orbs')
  if (!orbs) return

  const bounds = section.getBoundingClientRect()
  const x = (clientX - bounds.left) / bounds.width - 0.5
  const y = (clientY - bounds.top) / bounds.height - 0.5

  orbs.style.setProperty('--large-x', `${x * 4}px`)
  orbs.style.setProperty('--large-y', `${y * 4}px`)
  orbs.style.setProperty('--top-x', `${x * 12}px`)
  orbs.style.setProperty('--top-y', `${y * 12}px`)
  orbs.style.setProperty('--bottom-x', `${x * 28}px`)
  orbs.style.setProperty('--bottom-y', `${y * 28}px`)
}

function resetHeroOrbs(section) {
  const orbs = section.querySelector('.hero-orbs')
  if (!orbs) return

  for (const property of [
    '--large-x',
    '--large-y',
    '--top-x',
    '--top-y',
    '--bottom-x',
    '--bottom-y',
  ]) {
    orbs.style.setProperty(property, '0px')
  }
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Portfolio home">
          <span className="wordmark-name">Julian Broniewski</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span className={`menu-toggle-icon${menuOpen ? ' is-open' : ''}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav
          className="header-nav"
          id="main-navigation"
          aria-label="Main navigation"
          data-open={menuOpen}
          onClick={() => setMenuOpen(false)}
        >
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <ResumeDownload />
        </nav>
      </header>

      <section
        className="hero"
        id="top"
        aria-labelledby="hero-title"
        onPointerMove={(event) => {
          if (event.pointerType !== 'touch') {
            updateHeroOrbs(event.currentTarget, event.clientX, event.clientY)
          }
        }}
        onPointerLeave={(event) => resetHeroOrbs(event.currentTarget)}
      >
        <div className="hero-orbs" aria-hidden="true">
          <span className="hero-orb hero-orb-large" />
          <span className="hero-orb hero-orb-top" />
          <span className="hero-orb hero-orb-bottom" />
        </div>

        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            INDEPENDENT CREATIVE
          </p>

          <h1 id="hero-title">
            Good ideas deserve
            <br />
            a place to <span className="headline-accent">land.</span>
          </h1>

          <p className="hero-description">
            I craft thoughtful digital experiences that bring clarity to
            complex ideas and a little more feeling to the everyday.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work
              <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-text" href="#contact">
              Get in touch
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="hero-footer">
          <span>DESIGN WITH INTENTION. BUILT TO MATTER.</span>
          <a href="#about" aria-label="Scroll to about section">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-arrow" aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="about" id="about" aria-labelledby="about-title">
        <div className="about-media">
          <img
            src={pfpImage}
            alt="Portrait of Julian Broniewski"
          />
        </div>

        <div className="about-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            ABOUT
          </p>

          <h2 id="about-title">Creating thoughtful software.</h2>

          <p>
            I&apos;m a designer and developer who believes that every system should be organised, thoughtful and scalable, and that an appealing, intuitive and creative interface works wonders.
          </p>

          <p>
            I am a graduate of a technical high school with a specialization in programming. My primary areas of interest are C# and JavaScript technologies, though I am also keen on expanding my skills in other environments.
          </p>

          <p>
            I view artificial intelligence as a powerful assistant, but I never entrust it with full control over a project — I believe that strategic decisions, creativity, and code review should all remain in human hands.
          </p>

          <div className="availability">
            <span className="availability-dot" />
            Available for an internship / part-time work
          </div>
        </div>
      </section>

      <section className="skills" id="skills" aria-labelledby="skills-title">
        <div className="section-heading">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            SKILLS
          </p>

          <h2 id="skills-title">Tools, languages, and models I work with.</h2>
        </div>

        <div className="skills-grid">
          <article className="skill-card">
            <h3>Programming & markup languages</h3>
            <ul className="skill-list">
              <li>C#</li>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>PHP</li>
              <li>C++</li>
            </ul>
          </article>

          <article className="skill-card">
            <h3>Frameworks & libraries</h3>
            <ul className="skill-list">
              <li>ASP.NET Core MVC</li>
              <li>Entity Framework</li>
              <li>React</li>
              <li>Vite</li>
              <li>.NET MAUI</li>
            </ul>
          </article>

          <article className="skill-card">
            <h3>Programs &amp; tools</h3>
            <ul className="skill-list">
              <li>Figma</li>
              <li>GitHub</li>
              <li>Visual Studio</li>
              <li>VS Code</li>
              <li>Unity</li>
              <li>Blender</li>
            </ul>
          </article>

          <article className="skill-card">
            <h3>AI models</h3>
            <ul className="skill-list">
              <li>ChatGPT</li>
              <li>Claude</li>
              <li>Gemini</li>
              <li>GitHub Copilot</li>
              <li>Midjourney</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="projects" id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            SELECTED WORK
          </p>

          <h2 id="projects-title">A few things I’ve brought to life.</h2>
        </div>

        <div className="projects-grid">
          <article className="project-card">
            <div className="project-image">
              <img
                src={airbornePreview}
                alt="A 3D-rendered airship flying above the sea in AIRBORNE."
                loading="lazy"
              />
              <span className="project-number">01</span>
            </div>
            <div className="project-copy">
              <h3>AIRBORNE</h3>
              <p>
                A Unity-based airship simulator, featuring 2D and 3D assets, physics, and dynamic systems.
              </p>
            </div>
          </article>

          <article className="project-card">
            <div className="project-image">
              <img
                src={zseeimPreview}
                alt="The ZSEEiM secondary school building on a sunny day."
                loading="lazy"
              />
              <span className="project-number">02</span>
            </div>
            <div className="project-copy">
              <h3>ZSEEiM frontend</h3>
              <p>
                Interface design for a high school website, with a focus on clarity and usability.
              </p>
            </div>
          </article>
        </div>
      </section>
      <footer className="contact-footer" id="contact" aria-labelledby="contact-title">
        <div className="contact-footer-main">
          <div className="contact-footer-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              HAVE SOMETHING IN MIND?
            </p>
            <h2 id="contact-title">
              Let’s make something <span className="headline-accent">great.</span>
            </h2>
          </div>

          <nav className="contact-links" aria-label="Contact links">
            <a href="mailto:julian.broniewski@gmail.com">
              <span>Email</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/julian-broniewski-81137b438"
              target="_blank"
              rel="noreferrer"
            >
              <span>LinkedIn</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="https://github.com/Julian9B" target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
            <ResumeDownload footer />
          </nav>
        </div>

        <div className="contact-footer-bottom">
          <span>DESIGN WITH INTENTION. BUILT TO MATTER.</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  )
}

export default App
