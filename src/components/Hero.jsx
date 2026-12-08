import { useRef } from 'react'
import { copyText } from '../content.js'
import Eyebrow from './Eyebrow.jsx'
import './Hero.css'

const orbOffsets = [
  ['--large-x', '--large-y', 4],
  ['--top-x', '--top-y', 12],
  ['--bottom-x', '--bottom-y', 28],
]

function updateHeroOrbs(orbs, section, clientX, clientY) {
  const bounds = section.getBoundingClientRect()
  const x = (clientX - bounds.left) / bounds.width - 0.5
  const y = (clientY - bounds.top) / bounds.height - 0.5

  for (const [xProperty, yProperty, distance] of orbOffsets) {
    orbs.style.setProperty(xProperty, `${x * distance}px`)
    orbs.style.setProperty(yProperty, `${y * distance}px`)
  }
}

function resetHeroOrbs(orbs) {
  for (const [xProperty, yProperty] of orbOffsets) {
    orbs.style.setProperty(xProperty, '0px')
    orbs.style.setProperty(yProperty, '0px')
  }
}

export default function Hero() {
  const orbsRef = useRef(null)

  return (
    <section
      className="hero"
      id="top"
      aria-labelledby="hero-title"
      onPointerMove={(event) => {
        if (event.pointerType === 'touch' || !orbsRef.current) return
        updateHeroOrbs(orbsRef.current, event.currentTarget, event.clientX, event.clientY)
      }}
      onPointerLeave={() => {
        if (orbsRef.current) resetHeroOrbs(orbsRef.current)
      }}
    >
      <div className="hero-orbs" ref={orbsRef} aria-hidden="true">
        <span className="hero-orb hero-orb-large" />
        <span className="hero-orb hero-orb-top" />
        <span className="hero-orb hero-orb-bottom" />
      </div>

      <div className="hero-copy">
        <Eyebrow>{copyText.hero.eyebrow}</Eyebrow>

        <h1 id="hero-title">
          {copyText.hero.headingFirstLine}
          <br />
          {copyText.hero.headingSecondLine}{' '}
          <span className="headline-accent">{copyText.hero.headingAccent}</span>
        </h1>

        <p className="hero-description">{copyText.hero.description}</p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            {copyText.hero.projectsAction}
          </a>
          <a className="button button-text" href="#contact">
            {copyText.hero.contactAction}
          </a>
        </div>
      </div>

      <div className="hero-footer">
        <span>{copyText.hero.footerStatement}</span>
        <a href="#about" aria-label={copyText.hero.scrollAriaLabel}>
          <span>{copyText.hero.scrollLabel}</span>
          <span className="scroll-arrow" aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  )
}
