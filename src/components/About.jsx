import pfpImage from '../assets/profile/portrait.webp'
import { site } from '../data/site.js'
import Eyebrow from './Eyebrow.jsx'
import './About.css'

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about-media">
        <img src={pfpImage} alt="Portrait of Julian Broniewski" />
      </div>

      <div className="about-copy">
        <Eyebrow>ABOUT</Eyebrow>

        <h2 id="about-title">Creating thoughtful software.</h2>

        <p>
          I am a graduate of a technical high school with a specialization in programming. My primary areas of interest are C# and JavaScript technologies, though I am also keen on expanding my skills in other environments.
        </p>

        <p>
          I view artificial intelligence as a powerful assistant, but I never entrust it with full control over a project — I believe that strategic decisions, creativity, and code review should all remain in human hands.
        </p>

        <div className="availability">
          <span className="availability-dot" />
          {site.availability}
        </div>
      </div>
    </section>
  )
}
