import { copyText, skillsData } from '../content.js'
import Eyebrow from './Eyebrow.jsx'
import './Skills.css'

export default function Skills() {
  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <div className="section-heading">
        <Eyebrow>{copyText.skills.eyebrow}</Eyebrow>
        <h2 id="skills-title">{copyText.skills.heading}</h2>
      </div>

      <div className="skills-grid">
        {skillsData.map(({ title, items }) => (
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
