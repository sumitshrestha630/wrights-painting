/* global React */

const PROJECTS = [
  { id: 1, cat: 'Exterior', title: 'Porch & trim refresh',    blurb: 'Pressure wash, prime, two coats. Porch railing added.',  beforeImg: 'assets/Before1.jpg', afterImg: 'assets/After1.jpg' },
  { id: 2, cat: 'Exterior', title: 'Brick ranch repaint',     blurb: 'Full exterior repaint with updated trim color.',          beforeImg: 'assets/Before2.jpg', afterImg: 'assets/After2.jpg' },
  { id: 3, cat: 'Deck',     title: 'Deck & ramp build',       blurb: 'New pressure-treated deck and accessibility ramp.',       beforeImg: 'assets/Before3.png', afterImg: 'assets/After3.png' },
  { id: 4, cat: 'Interior', title: 'Hilltop kitchen cabinets', blurb: 'Sanded, primed, sprayed satin.',                         before: '#A89580', after: '#1F2A33' },
  { id: 5, cat: 'Exterior', title: 'Bramblewood farmhouse',    blurb: 'Trim, siding, front door redo.',                         before: '#878078', after: '#D8D2C4' },
  { id: 6, cat: 'Repair',   title: 'West Oak ceiling patch',   blurb: 'Drywall patch, skim, paint.',                            before: '#B5AFA4', after: '#F5F2EC' },
];

function ProjectTile({ p, flipped, onFlip }) {
  const hasPhotos = p.beforeImg && p.afterImg;
  return (
    <article className="wh-tile" onClick={() => onFlip(p.id)}>
      <div
        className="wh-tile-img"
        style={hasPhotos ? {} : { background: flipped ? p.after : p.before }}
      >
        {hasPhotos ? (
          <img
            className="wh-tile-photo"
            src={flipped ? p.afterImg : p.beforeImg}
            alt={flipped ? `After: ${p.title}` : `Before: ${p.title}`}
          />
        ) : (
          <svg className="wh-tile-svg" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M0 90 L40 60 L80 90 L80 140 L0 140 Z M80 90 L130 50 L180 90 L180 140 L80 140 Z" fill="rgba(0,0,0,0.12)" />
            <rect x="30" y="100" width="14" height="22" fill="rgba(0,0,0,0.18)" />
            <rect x="100" y="100" width="14" height="22" fill="rgba(0,0,0,0.18)" />
          </svg>
        )}
        <span className="wh-tile-stamp">{flipped ? 'AFTER' : 'BEFORE'}</span>
        <span className="wh-tile-cat">{p.cat}</span>
      </div>
      <div className="wh-tile-body">
        <h4>{p.title}</h4>
        <p>{p.blurb}</p>
      </div>
    </article>
  );
}

function Gallery() {
  const [filter, setFilter]   = React.useState('All');
  const [flipped, setFlipped] = React.useState({});
  const cats = ['All', 'Interior', 'Exterior', 'Deck', 'Repair'];
  const shown = PROJECTS.filter(p => filter === 'All' || p.cat === filter);
  const toggle = (id) => setFlipped(f => ({ ...f, [id]: !f[id] }));

  return (
    <section className="wh-section wh-section-tinted" id="work">
      <div className="wh-container">
        <div className="wh-section-head">
          <div className="wh-eyebrow">— RECENT JOBS</div>
          <h2 className="wh-section-title">BEFORE &amp; AFTER.</h2>
          <p className="wh-section-lede">Click any project to flip between before and after.</p>
        </div>

        <div className="wh-filter-row">
          {cats.map(c => (
            <button
              key={c}
              className={`wh-filter ${filter === c ? 'is-active' : ''}`}
              onClick={() => setFilter(c)}
            >{c}</button>
          ))}
          <span className="wh-filter-hint">{shown.length} project{shown.length === 1 ? '' : 's'}</span>
        </div>

        <div className="wh-tile-grid">
          {shown.map(p => (
            <ProjectTile key={p.id} p={p} flipped={!!flipped[p.id]} onFlip={toggle} />
          ))}
        </div>
      </div>
    </section>
  );
}

window.Gallery = Gallery;
