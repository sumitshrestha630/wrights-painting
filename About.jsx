/* global React, Icon */

function About({ onCta }) {
  return (
    <section className="wh-section wh-about" id="about">
      <div className="wh-container wh-about-grid">
        <div className="wh-about-portrait">
          <div className="wh-portrait-frame" aria-label="Photo of the Wright family">
            <div className="wh-portrait-bg">
              <img src="assets/Family.jpg" alt="The Wright family" />
            </div>
            <div className="wh-portrait-tag">
              <span className="wh-portrait-name">MORGAN WRIGHT</span>
              <span className="wh-portrait-role">Owner &amp; Operator</span>
            </div>
          </div>
          <div className="wh-portrait-stamps">
            <div className="wh-stat">
              <span className="wh-stat-num">25<span>+</span></span>
              <span className="wh-stat-label">Years on the job</span>
            </div>
            <div className="wh-stat">
              <span className="wh-stat-num">100%</span>
              <span className="wh-stat-label">Family-owned</span>
            </div>
          </div>
        </div>

        <div className="wh-about-copy">
          <div className="wh-eyebrow">— MEET THE OWNER</div>
          <h2 className="wh-section-title">HI, I'M MORGAN.</h2>

          <p className="wh-about-lede">
            I'm the owner and operator of Wright's Painting &amp; More. With
            over 25 years of hands-on experience in painting and a wide range
            of home improvement services, I take pride in delivering quality
            work, attention to detail, and results you can trust.
          </p>

          <p>
            This business is more than just a job for me — it's about building
            something lasting for our family. My wife and I started Wright's
            Painting &amp; More to create a strong foundation and future for
            our two boys, while serving our community with honesty, reliability,
            and craftsmanship.
          </p>

          <p>
            Whether it's painting, repairs, or other home improvement needs,
            we treat every project like it's our own home. Thank you for
            supporting a family-owned and operated business — we look forward
            to working with you.
          </p>

          <div className="wh-about-sign">— Morgan Wright</div>

          <div className="wh-about-ctas">
            <button className="wh-btn-stamp" onClick={onCta}>
              <Icon name="phone" size={16} stroke={2.4} />
              Reach out for a free estimate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

window.About = About;
