import { eventConfig } from '../data/event.js';

export function Sponsors() {
  return (
    <section id="sponsors" className="section section--grid-soft" aria-labelledby="sponsors-heading">
      <div className="container">
        <div className="section-header section-header--numbered reveal">
          <span className="section-number" aria-hidden="true">07</span>
          <span className="section-eyebrow">Sponsors &amp; Partners</span>
          <h2 id="sponsors-heading" className="section-title">
            Organizations powering <em>Sankalp</em>
          </h2>
          <p className="section-lead">
            Grateful to the partners helping bring ideas worth spreading to Nashik.
          </p>
        </div>

        <div className="sponsors-tiers">
          {eventConfig.sponsorTiers.map((group) => (
            <div key={group.tier} className="tier-block reveal">
              <div className="tier-header">
                <h3 className="tier-title">{group.tier}</h3>
                <span className="tier-sub">{group.subtitle}</span>
              </div>
              <div
                className={`sponsor-tiles${group.items.length > 1 ? ' sponsor-tiles--multi' : ''}`}
              >
                {group.items.map((partner) => (
                  <div
                    key={partner.name}
                    className={`sponsor-tile${partner.accent ? ' sponsor-tile--accent' : ''}`}
                  >
                    <div className="sponsor-monogram" aria-hidden="true">
                      {partner.monogram}
                    </div>
                    <div>
                      <p className="sponsor-name">{partner.name}</p>
                      <p className="sponsor-tag">{partner.tag}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
