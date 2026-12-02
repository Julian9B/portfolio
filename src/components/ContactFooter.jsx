import { contactLinks, site } from '../data/site.js'
import Eyebrow from './Eyebrow.jsx'
import ResumeDownload from './ResumeDownload.jsx'
import './ContactFooter.css'

export default function ContactFooter({ activeProject }) {
  return (
    <footer className="contact-footer" id="contact" aria-labelledby="contact-title">
      <div className="contact-footer-main">
        <div className="contact-footer-copy">
          <Eyebrow>HAVE SOMETHING IN MIND?</Eyebrow>
          <h2 id="contact-title">
            Let’s create <span className="headline-accent">together.</span>
          </h2>
        </div>

        <nav className="contact-links" aria-label="Contact links">
          {contactLinks.map(({ label, href, external }) => (
            <a
              key={label}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
            >
              <span>{label}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
          <ResumeDownload footer />
        </nav>
      </div>

      <div className="contact-footer-bottom">
        <span className="copyright-credit">
          <span className="copyright-symbol" aria-hidden="true">&copy;</span>
          <span>{site.year} {site.name.toUpperCase()}</span>
        </span>
        <a href={activeProject ? '#projects' : '#top'}>
          {activeProject ? 'ALL PROJECTS ↑' : 'BACK TO TOP ↑'}
        </a>
      </div>
    </footer>
  )
}
