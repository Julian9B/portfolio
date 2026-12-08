import { contactLinks, copyText, site } from '../content.js'
import Eyebrow from './Eyebrow.jsx'
import ResumeDownload from './ResumeDownload.jsx'
import './ContactFooter.css'

export default function ContactFooter({ activeProject }) {
  return (
    <footer className="contact-footer" id="contact" aria-labelledby="contact-title">
      <div className="contact-footer-main">
        <div className="contact-footer-copy">
          <Eyebrow>{copyText.contact.eyebrow}</Eyebrow>
          <h2 id="contact-title">
            {copyText.contact.headingPrefix}
            <span className="headline-accent">{copyText.contact.headingAccent}</span>
          </h2>
        </div>

        <nav className="contact-links" aria-label={copyText.contact.linksLabel}>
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
          {activeProject ? copyText.contact.allProjectsLabel : copyText.contact.backToTopLabel}
        </a>
      </div>
    </footer>
  )
}
