import { skills } from '../data/skills.js'
import Eyebrow from './Eyebrow.jsx'
import './Skills.css'

export default function Skills() {
  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <div className="section-heading">
        <Eyebrow>SKILLS</Eyebrow>
        <h2 id="skills-title">Tools, languages, and AI I work with.</h2>
      </div>

      <div className="skills-grid">
        {skills.map(({ title, items }) => (
          <article className="skill-card" key={title}>
            <h3>{title}</h3>
            <ul className="skill-list">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
