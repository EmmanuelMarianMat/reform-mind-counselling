import './Services.css'
import { services } from '../data'
import { iconMap } from './Icons'

function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Our Services</h2>

        <div className="services-grid">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.iconName]
            const isLast = index === services.length - 1

            return (
              <div
                key={service.id}
                className={`card card--animated card--hover-bar service-card ${isLast ? 'service-card--centered' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="service-icon icon-container icon-container--rounded icon-container--gradient">
                  {IconComponent && <IconComponent size={28} />}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
