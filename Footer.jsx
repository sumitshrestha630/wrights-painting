/* global React, Icon */

function Footer() {
  return (
    <footer className="wh-footer">
      <div className="wh-container wh-footer-grid">
        <div className="wh-footer-brand">
          <img src="assets/wrights-logo.jpg" alt="Wright's Painting &amp; More" />
          <p>Locally owned. Built on hard work, quality craftsmanship, and pride in every job.</p>
        </div>

        <div className="wh-footer-col">
          <h5>Services</h5>
          <a href="#services">Interior painting</a>
          <a href="#services">Exterior painting</a>
          <a href="#services">Drywall &amp; repair</a>
          <a href="#services">Deck &amp; fence</a>
          <a href="#services">Handyman work</a>
        </div>

        <div className="wh-footer-col">
          <h5>Contact</h5>
          <a href="tel:5555550142"><Icon name="phone" size={14} /> (555) 555-0142</a>
          <a href="mailto:hello@wrightspainting.example"><Icon name="mail" size={14} /> hello@wrightspainting.example</a>
          <span><Icon name="pin" size={14} /> Serving the tri-county area [TBD]</span>
          <span><Icon name="clock" size={14} /> Mon–Sat, 7:30a–6p</span>
        </div>

        <div className="wh-footer-col">
          <h5>The fine print</h5>
          <span>Licensed &amp; insured</span>
          <span>Lic. #00428-W [TBD]</span>
          <span>Free written estimates</span>
          <span>Workmanship 2-yr warranty</span>
        </div>
      </div>

      <div className="wh-footer-bar">
        <span>© {new Date().getFullYear()} Wright's Painting &amp; More. All rights reserved.</span>
        <span className="wh-footer-mono">Owner-operated · Locally owned</span>
      </div>
    </footer>
  );
}

window.Footer = Footer;
