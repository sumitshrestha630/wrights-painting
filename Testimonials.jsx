/* global React, Icon */

const REVIEWS = [
  { quote: "Showed up when they said they would, finished a day early, and the trim work is sharper than the day we moved in. Hire them.", who: "S. M.", where: "Cedar Ridge — exterior repaint" },
  { quote: "Drop cloths everywhere, edges crisp, zero paint where it shouldn't be. They cleaned up better than my last housecleaning.", who: "J. & R. P.", where: "Hilltop — kitchen + hallway" },
  { quote: "Got three quotes. Wright's was the most thorough walkthrough and the only one that called me back the same week. Easy choice.", who: "D. K.", where: "Maple Street — full interior" },
];

function Testimonials() {
  const [i, setI] = React.useState(0);
  const r = REVIEWS[i];
  return (
    <section className="wh-section wh-section-dark" id="reviews">
      <div className="wh-container">
        <div className="wh-review">
          <div className="wh-review-stars" aria-label="five stars">
            {[0, 1, 2, 3, 4].map(n => (
              <Icon key={n} name="star" size={20} stroke={1.6}
                    style={{ fill: 'var(--brand-green)', color: 'var(--brand-green)' }} />
            ))}
          </div>
          <blockquote className="wh-review-quote">
            &ldquo;{r.quote}&rdquo;
          </blockquote>
          <div className="wh-review-attrib">
            <strong>{r.who}</strong>
            <span>{r.where}</span>
          </div>

          <div className="wh-review-dots">
            {REVIEWS.map((_, n) => (
              <button key={n}
                      className={`wh-dot-btn ${n === i ? 'is-active' : ''}`}
                      aria-label={`review ${n + 1}`}
                      onClick={() => setI(n)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

window.Testimonials = Testimonials;
