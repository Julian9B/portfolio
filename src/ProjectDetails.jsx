import { useState } from 'react'

function ProjectGallery({ project }) {
  const [activeImage, setActiveImage] = useState(0)
  const image = project.gallery[activeImage]

  function showImage(offset) {
    setActiveImage((current) => (current + offset + project.gallery.length) % project.gallery.length)
  }

  return (
    <section className="project-gallery" aria-labelledby="gallery-title">
      <div className="project-detail-section-heading">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          GALLERY
        </p>
        <h2 id="gallery-title">A closer look.</h2>
      </div>

      <figure className="gallery-slide">
        <div className="gallery-visual">
          <div className="gallery-frame">
            <img src={image.src} alt={image.alt} />
          </div>
          {project.gallery.length > 1 && (
            <div className="gallery-controls">
              <button type="button" onClick={() => showImage(-1)} aria-label="Show previous image">
                ←
              </button>
              <span aria-live="polite">
                {String(activeImage + 1).padStart(2, '0')} / {String(project.gallery.length).padStart(2, '0')}
              </span>
              <button type="button" onClick={() => showImage(1)} aria-label="Show next image">
                →
              </button>
            </div>
          )}
        </div>
        <figcaption className="gallery-caption">{image.caption}</figcaption>
      </figure>
      <div className="gallery-thumbnails" aria-label="Choose a gallery image">
        {project.gallery.map((galleryImage, index) => (
          <button
            className={index === activeImage ? 'is-active' : ''}
            key={galleryImage.src}
            type="button"
            aria-label={`Show image ${index + 1}: ${galleryImage.alt}`}
            aria-pressed={index === activeImage}
            onClick={() => setActiveImage(index)}
          >
            <img src={galleryImage.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </section>
  )
}

function ProjectDetails({ project }) {
  return (
    <article className="project-details" aria-labelledby="project-detail-title">
      <header className="project-detail-hero">
        <div className="project-detail-heading">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            PROJECT {project.number}
          </p>
          <h1 id="project-detail-title">{project.title}</h1>
          <p className="project-detail-summary">{project.summary}</p>
          <div className="project-detail-meta">
            <div>
              <span className="detail-label">TIMELINE</span>
              <span>{project.timeline}</span>
            </div>
            <div>
              <span className="detail-label">TECH STACK</span>
              <ul className="project-tech-list">
                {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </div>
          </div>
          {project.links.length > 0 && (
            <nav className="project-detail-links" aria-label={`${project.title} project links`}>
              {project.links.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer">
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          )}
        </div>
        <div className="project-detail-cover">
          <img src={project.cover} alt={project.coverAlt} />
        </div>
      </header>

      <section className="project-overview" aria-labelledby="project-overview-title">
        <div className="project-detail-section-heading">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            OVERVIEW
          </p>
          <h2 id="project-overview-title">The story behind it.</h2>
        </div>
        <p>{project.overview}</p>
      </section>

      <ProjectGallery project={project} />

      <div className="project-detail-lists">
        <section className="project-detail-list" aria-labelledby="self-made-title">
          <div className="project-detail-section-heading">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              MY CONTRIBUTION
            </p>
            <h2 id="self-made-title">Made by me.</h2>
          </div>
          <ul>{project.selfMade.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>

        <section className="project-detail-list" aria-labelledby="ai-uses-title">
          <div className="project-detail-section-heading">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              AI USE
            </p>
            <h2 id="ai-uses-title">AI as a tool.</h2>
          </div>
          <ul>{project.aiUses.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
    </article>
  )
}

export default ProjectDetails
