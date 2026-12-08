import { copyText, profileImage, site } from '../content.js'
import Eyebrow from './Eyebrow.jsx'
import './About.css'

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about-media">
        <img src={profileImage} alt={copyText.about.portraitAlt} />
      </div>

      <div className="about-copy">
        <Eyebrow>{copyText.about.eyebrow}</Eyebrow>

        <h2 id="about-title">{copyText.about.heading}</h2>

        {copyText.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

        <div className="availability">
          <span className="availability-dot" />
          {site.availability}
        </div>
      </div>
    </section>
  )
}
