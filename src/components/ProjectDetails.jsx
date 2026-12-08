import { copyText } from '../content.js'
import Eyebrow from './Eyebrow.jsx'
import ProjectGallery from './ProjectGallery.jsx'
import './ProjectDetails.css'

export default function ProjectDetails({ project }) {
  return (
    <article className="project-details" aria-labelledby="project-detail-title">
      <header className="project-detail-hero">
        <div className="project-detail-heading">
          <Eyebrow>{copyText.projectDetails.projectLabel} {project.number}</Eyebrow>
          <h1 id="project-detail-title">{project.title}</h1>
          <p className="project-detail-summary">{project.summary}</p>
          <div className="project-detail-meta">
            <div>
              <span className="detail-label">{copyText.projectDetails.timelineLabel}</span>
              <span>{project.timeline}</span>
            </div>
            <div>
              <span className="detail-label">{copyText.projectDetails.technologyLabel}</span>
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
          <Eyebrow>{copyText.projectDetails.overviewEyebrow}</Eyebrow>
          <h2 id="project-overview-title">{copyText.projectDetails.overviewHeading}</h2>
        </div>
        <p>{project.overview}</p>
      </section>

      <ProjectGallery project={project} />

      <div className="project-detail-lists">
        <section className="project-detail-list" aria-labelledby="self-made-title">
          <div className="project-detail-section-heading">
            <Eyebrow>{copyText.projectDetails.contributionEyebrow}</Eyebrow>
            <h2 id="self-made-title">{copyText.projectDetails.contributionHeading}</h2>
          </div>
          <ul>{project.selfMade.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>

        <section className="project-detail-list" aria-labelledby="ai-uses-title">
          <div className="project-detail-section-heading">
            <Eyebrow>{copyText.projectDetails.aiEyebrow}</Eyebrow>
            <h2 id="ai-uses-title">{copyText.projectDetails.aiHeading}</h2>
          </div>
          <ul>{project.aiUses.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
    </article>
  )
}
