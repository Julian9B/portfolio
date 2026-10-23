function App() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Portfolio home">
          <span className="wordmark-mark">J.</span>
          <span className="wordmark-label">DESIGN &amp; DEVELOPMENT</span>
        </a>

        <nav className="header-nav" aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <span className="availability">
            <span className="availability-dot" />
            Available for select work
          </span>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            INDEPENDENT CREATIVE
          </p>

          <h1 id="hero-title">
            Good ideas
            <br />
            deserve a place
            <br />
            to <span className="headline-accent">land.</span>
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

        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit art-orbit-outer" />
          <div className="art-orbit art-orbit-inner" />
          <div className="art-disc">
            <span className="art-disc-shine" />
          </div>
          <span className="art-star art-star-one">✳</span>
          <span className="art-star art-star-two">✳</span>
          <span className="art-caption">IDEAS IN MOTION</span>
          <span className="art-coordinate">01 — 06</span>
        </div>

        <div className="hero-footer">
          <span>DESIGN WITH INTENTION. BUILT TO MATTER.</span>
          <a href="#projects" aria-label="Scroll to projects">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-arrow" aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
    </main>
  )
}

export default App
