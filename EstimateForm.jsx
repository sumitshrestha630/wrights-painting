/* global React, Icon */

function EstimateForm() {
  const [sent, setSent]       = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [error, setError]     = React.useState(null);
  const [form, setForm] = React.useState({
    name: '', phone: '', email: '',
    service: 'Interior painting',
    timing: 'Within a month',
    notes: '',
  });
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      const res = await fetch('https://formspree.io/f/mbdeyjnn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setSent(true);
      } else {
        setError(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <section className="wh-section wh-section-green" id="estimate">
        <div className="wh-container wh-sent">
          <div className="wh-sent-mark"><Icon name="check" size={48} stroke={3} /></div>
          <h2 className="wh-section-title">THANKS — WE'LL BE IN TOUCH.</h2>
          <p className="wh-section-lede">
            We typically reply within one business day, sometimes the same afternoon.
            For anything urgent, give us a ring at <a href="tel:5555550142">(555) 555-0142</a>.
          </p>
          <button className="wh-btn-ghost-dark" onClick={() => setSent(false)}>Submit another</button>
        </div>
      </section>
    );
  }

  return (
    <section className="wh-section wh-section-green" id="estimate">
      <div className="wh-container wh-estimate">
        <div className="wh-estimate-copy">
          <div className="wh-eyebrow wh-eyebrow-dark">— FREE ESTIMATE</div>
          <h2 className="wh-section-title">TELL US ABOUT THE JOB.</h2>
          <p className="wh-section-lede wh-lede-dark">
            We'll come look at it, talk through what you want, and send you a written
            estimate. No charge, no pressure.
          </p>
          <ul className="wh-estimate-list">
            <li><Icon name="check" size={18} stroke={2.6} /> On-site walkthrough</li>
            <li><Icon name="check" size={18} stroke={2.6} /> Written, itemized quote</li>
            <li><Icon name="check" size={18} stroke={2.6} /> No-cost, no-obligation</li>
          </ul>
        </div>

        <form className="wh-form" onSubmit={onSubmit}>
          <div className="wh-form-row">
            <label>Name<input required value={form.name} onChange={set('name')} placeholder="First & last" /></label>
          </div>
          <div className="wh-form-row wh-form-row-2">
            <label>Phone<input required type="tel" value={form.phone} onChange={set('phone')} placeholder="(555) 555-0142" /></label>
            <label>Email<input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" /></label>
          </div>
          <div className="wh-form-row wh-form-row-2">
            <label>Service
              <select value={form.service} onChange={set('service')}>
                <option>Interior painting</option>
                <option>Exterior painting</option>
                <option>Drywall &amp; repair</option>
                <option>Doors &amp; trim</option>
                <option>Deck &amp; fence</option>
                <option>Handyman / other</option>
              </select>
            </label>
            <label>Timing
              <select value={form.timing} onChange={set('timing')}>
                <option>As soon as possible</option>
                <option>Within a month</option>
                <option>1–3 months</option>
                <option>Just planning ahead</option>
              </select>
            </label>
          </div>
          <div className="wh-form-row">
            <label>What needs doing?
              <textarea rows={3} value={form.notes} onChange={set('notes')}
                        placeholder="A few rooms, the trim is in rough shape, etc." />
            </label>
          </div>
          <button type="submit" className="wh-btn-stamp wh-btn-lg" disabled={sending}>
            {sending ? 'Sending…' : 'Send estimate request'}
            {!sending && <Icon name="arrow" size={18} stroke={2.4} />}
          </button>
          {error && <p className="wh-form-error">{error}</p>}
          <p className="wh-form-foot">We'll only use your info to talk about your project. No spam.</p>
        </form>
      </div>
    </section>
  );
}

window.EstimateForm = EstimateForm;
