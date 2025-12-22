import './Team.css'
import { teamMembers } from '../data'
import { PhoneIcon, MailIcon } from './Icons'
import { getInitials } from '../utils/getInitials'

function Team() {
  return (
    <section id="team" className="team">
      <div className="container">
        <h2 className="section-title gold-text">Resource Team</h2>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className="card card--animated team-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="team-avatar icon-container icon-container--circle icon-container--gradient-solid">
                <span className="avatar-initials">{getInitials(member.name)}</span>
              </div>

              <div className="team-info">
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p className="team-credentials">{member.credentials}</p>

                {member.phone && (
                  <div className="team-contact">
                    <a href={`tel:${member.phone}`}>
                      <PhoneIcon size={16} />
                      {member.phone}
                    </a>
                  </div>
                )}

                {member.email && (
                  <div className="team-contact">
                    <a href={`mailto:${member.email}`}>
                      <MailIcon size={16} />
                      {member.email}
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team
