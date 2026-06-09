/* global React, Icon */

function Header({ activeSection, onNav }) {
  const [open, setOpen] = React.useState(false);
  const links = [
    { id: 'services', label: 'Services' },
    { id: 'work',     label: 'Our Work' },
    { id: 'about',    label: 'Meet Morgan' },
    { id: 'reviews',  label: 'Reviews' },
    { id: 'estimate', label: 'Estimate' },
  ];
  return (
    <header className="wh-header">
      <a className="wh-brand" href="#top" onClick={(e) => { e.preventDefault(); onNav('top'); }}>
        <img src="assets/wrights-logo.jpg" alt="Wright's Painting &amp; More" />
        <span className="wh-brand-text">
          <strong>WRIGHT'S</strong>
          <small>Painting &amp; More</small>
        </span>
      </a>

      <nav className="wh-nav">
        {links.map(l => (
          <a key={l.id}
             href={`#${l.id}`}
             className={activeSection === l.id ? 'is-active' : ''}
             onClick={(e) => { e.preventDefault(); onNav(l.id); }}>
            {l.label}
          </a>
        ))}
      </nav>

      <div className="wh-cta">
        <a className="wh-phone" href="tel:5555550142">
          <Icon name="phone" size={16} stroke={2.2} />
          <span>(555) 555-0142</span>
        </a>
        <button className="wh-btn-stamp" onClick={() => onNav('estimate')}>
          Get a free estimate
        </button>
        <button className="wh-burger" onClick={() => setOpen(!open)} aria-label="menu">
          <Icon name={open ? 'x' : 'menu'} size={22} />
        </button>
      </div>

      {open && (
        <div className="wh-mobile-menu">
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => { e.preventDefault(); setOpen(false); onNav(l.id); }}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

window.Header = Header;
