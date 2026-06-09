/* global React, Icon */

const SERVICES = [
  { icon: 'brush',  title: 'Interior Painting', blurb: 'Walls, ceilings, trim, doors. Two coats, taped and dropped. Sherwin-Williams or Benjamin Moore — your call.' },
  { icon: 'home',   title: 'Exterior Painting', blurb: 'Power-washed, scraped, primed, painted. Built to stand up to four seasons of weather.' },
  { icon: 'square', title: 'Drywall & Repair',  blurb: 'Patches, skim coats, water-damage fixes. Back to smooth, ready to paint.' },
  { icon: 'door',   title: 'Doors & Trim',      blurb: 'New trim, fresh stain, hung doors. The finish work that makes a room feel done.' },
  { icon: 'spray',  title: 'Deck & Fence',      blurb: 'Cleaning, staining, and sealing decks, fences, and outdoor wood. UV-protected finishes.' },
  { icon: 'hammer', title: 'Handyman Work',     blurb: 'The "& more" in our name. Small repairs, mounting, weatherproofing — ask and we\'ll tell you yes or no.' },
];

function Services() {
  return (
    <section className="wh-section" id="services">
      <div className="wh-container">
        <div className="wh-section-head">
          <div className="wh-eyebrow">— WHAT WE DO</div>
          <h2 className="wh-section-title">SERVICES, PLAIN AND SIMPLE.</h2>
          <p className="wh-section-lede">
            Painting is what we're known for. The "&amp; more" is everything else
            we'd do at our own house.
          </p>
        </div>

        <div className="wh-services-grid">
          {SERVICES.map(s => (
            <article key={s.title} className="wh-service-card">
              <div className="wh-service-icon">
                <Icon name={s.icon} size={28} stroke={2.2} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.blurb}</p>
              <a className="wh-service-link" href="#estimate"
                 onClick={(e) => { e.preventDefault(); document.getElementById('estimate').scrollIntoView({ behavior: 'smooth' }); }}>
                Get a quote <Icon name="arrow" size={14} stroke={2.4} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Services = Services;
