import './About.css'
import { aboutValues, aboutContent } from '../data'
import { ShieldIcon, CheckCircleIcon, HeartIcon } from './Icons'

// Map icon names to components
const iconComponents = {
  Shield: ShieldIcon,
  CheckCircle: CheckCircleIcon,
  Heart: HeartIcon,
}

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">{aboutContent.title}</h2>

        <div className="about-content">
          <div className="card card--large card--accent-top about-card">
            <div className="about-text">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="about-values">
            {aboutValues.map(({ id, title, description, iconName }) => {
              const IconComponent = iconComponents[iconName]
              return (
                <div key={id} className="card card--accent-bottom value-card">
                  <div className="value-icon icon-container icon-container--circle icon-container--gradient-solid">
                    {IconComponent && <IconComponent size={32} />}
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
