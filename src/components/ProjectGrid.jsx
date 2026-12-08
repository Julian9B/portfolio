import { copyText, projects } from '../content.js'
import Eyebrow from './Eyebrow.jsx'
import './ProjectGrid.css'

export default function ProjectGrid() {
  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <Eyebrow>{copyText.projects.eyebrow}</Eyebrow>
        <h2 id="projects-title">{copyText.projects.heading}</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <a className="project-card" href={`#project/${project.id}`} key={project.id}>
            <div className="project-image">
              <img src={project.coverThumbnail} alt={project.coverAlt} loading="lazy" />
              <span className="project-number">{project.number}</span>
            </div>
            <div className="project-copy">
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
