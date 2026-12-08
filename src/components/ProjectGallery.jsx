import { useState } from 'react'
import { copyText } from '../content.js'
import Eyebrow from './Eyebrow.jsx'
import './ProjectGallery.css'

export default function ProjectGallery({ project }) {
  const [activeImage, setActiveImage] = useState(0)
  const image = project.gallery[activeImage]

  function showImage(offset) {
    setActiveImage((current) => (current + offset + project.gallery.length) % project.gallery.length)
  }

  return (
    <section className="project-gallery" aria-labelledby="gallery-title">
      <div className="project-detail-section-heading">
        <Eyebrow>{copyText.gallery.eyebrow}</Eyebrow>
        <h2 id="gallery-title">{copyText.gallery.heading}</h2>
      </div>

      <figure className="gallery-slide">
        <div className="gallery-visual">
          <div className="gallery-frame">
            <img src={image.src} alt={image.alt} />
          </div>
          {project.gallery.length > 1 && (
            <div className="gallery-controls">
              <button
                type="button"
                onClick={() => showImage(-1)}
                aria-label={copyText.gallery.previousImageLabel}
              >
                ←
              </button>
              <span aria-live="polite">
                {String(activeImage + 1).padStart(2, '0')} / {String(project.gallery.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => showImage(1)}
                aria-label={copyText.gallery.nextImageLabel}
              >
                →
              </button>
            </div>
          )}
        </div>
        <figcaption className="gallery-caption">{image.caption}</figcaption>
      </figure>
      <div className="gallery-thumbnails" aria-label={copyText.gallery.chooseImageLabel}>
        {project.gallery.map((galleryImage, index) => (
          <button
            className={index === activeImage ? 'is-active' : ''}
            key={galleryImage.src}
            type="button"
            aria-label={copyText.gallery.showImageLabel
              .replace('{index}', String(index + 1))
              .replace('{alt}', galleryImage.alt)}
            aria-pressed={index === activeImage}
            onClick={() => setActiveImage(index)}
          >
            <img src={galleryImage.thumbnail} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </section>
  )
}
