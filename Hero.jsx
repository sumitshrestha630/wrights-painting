/* global React, Icon */

function Hero({ onCta }) {
  return (
    <section className="wh-hero" id="top">
      <div className="wh-hero-bg" aria-hidden="true">
        <img src="assets/wrights-logo.jpg" alt="" className="wh-hero-watermark" />
      </div>

      <div className="wh-hero-inner">
        <div className="wh-hero-eyebrow">
          <span className="wh-dot"></span>
          LOCAL · LICENSED · INSURED
        </div>

        <h1 className="wh-hero-title">
          A FRESH COAT.<br />
          <span className="wh-hero-accent">DONE RIGHT.</span>
        </h1>

        <p className="wh-hero-lede">
          Interior, exterior, and everything in between — by a local crew that
          shows up on time and cleans up after.
        </p>

        <div className="wh-hero-ctas">
          <button className="wh-btn-stamp wh-btn-lg" onClick={onCta}>
            Get a free estimate
            <Icon name="arrow" size={18} stroke={2.4} />
          </button>
          <a className="wh-btn-ghost-dark" href="#work"
             onClick={(e) => { e.preventDefault(); document.getElementById('work').scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
            View our work
          </a>
        </div>

        <ul className="wh-hero-stamps">
          <li><Icon name="check" size={16} stroke={2.6} /> Two-coat guarantee</li>
          <li><Icon name="check" size={16} stroke={2.6} /> Free on-site quotes</li>
          <li><Icon name="check" size={16} stroke={2.6} /> Cleanup included</li>
        </ul>
      </div>
    </section>
  );
}

window.Hero = Hero;
