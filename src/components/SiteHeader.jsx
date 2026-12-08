import { useEffect, useRef, useState } from 'react'
import { copyText, site } from '../content.js'
import ResumeDownload from './ResumeDownload.jsx'
import './SiteHeader.css'

export default function SiteHeader({ activeProject }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const menuToggleRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined

    function closeOnOutsidePointer(event) {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }

    function closeOnHashChange() {
      setMenuOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsidePointer)
    document.addEventListener('keydown', closeOnEscape)
    window.addEventListener('hashchange', closeOnHashChange)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer)
      document.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('hashchange', closeOnHashChange)
    }
  }, [menuOpen])

  function closeMenuOnNavigation(event) {
    if (event.target instanceof Element && event.target.closest('a')) {
      setMenuOpen(false)
    }
  }

  return (
    <header className="site-header" ref={headerRef} onClick={closeMenuOnNavigation}>
      <a className="wordmark" href="#top" aria-label={copyText.header.homeLabel}>
        <span className="wordmark-name">{site.name}</span>
      </a>

      <button
        className="menu-toggle"
        ref={menuToggleRef}
        type="button"
        aria-label={menuOpen ? copyText.header.closeMenuLabel : copyText.header.openMenuLabel}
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
        aria-label={copyText.header.navigationLabel}
        data-open={menuOpen}
      >
        {activeProject ? (
          <a href="#projects">{copyText.header.allProjectsLabel}</a>
        ) : (
          copyText.header.navigationLinks.map(({ label, href }) => (
            <a href={href} key={href}>{label}</a>
          ))
        )}
        <ResumeDownload />
      </nav>
    </header>
  )
}
