import { eventConfig } from '../data/event.js';

const ACCENTS = ['crimson', 'amber', 'rose', 'gold'];

function TeamGroup({ title, members, gridClass = '' }) {
  return (
    <div>
      <h3 className="team-group-heading">{title}</h3>
      <div className={`team-grid ${gridClass}`}>
        {members.map((member, idx) => (
          <article key={member.name} className="team-card reveal">
            <div
              className={`avatar avatar--sm avatar--${ACCENTS[idx % ACCENTS.length]}`}
              aria-hidden="true"
            >
              {member.initials}
            </div>
            <div>
              <h4 className="team-card__name">{member.name}</h4>
              <p className="team-card__role">{member.role}</p>
              <p className="team-card__dept">{member.department}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Team() {
  const { team } = eventConfig;

  return (
    <section id="committee" className="section section--glow-left" aria-labelledby="committee-heading">
      <div className="container">
        <div className="section-header section-header--numbered reveal">
          <span className="section-number" aria-hidden="true">06</span>
          <span className="section-eyebrow">Organizing Committee</span>
          <h2 id="committee-heading" className="section-title">
            The student team <em>behind the lights</em>
          </h2>
          <p className="section-lead">
            Independent curation, production, and partnerships led by KKWIEER students with
            faculty guidance.
          </p>
        </div>

        <div className="team-groups">
          <TeamGroup title="Leadership" members={team.leadership} />
          <TeamGroup title="Core Organizing Team" members={team.core} gridClass="team-grid--three" />
          <TeamGroup title="Faculty Organizer" members={team.faculty} />
        </div>
      </div>
    </section>
  );
}
