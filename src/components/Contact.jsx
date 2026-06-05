import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    if (form.name && form.email && form.message) setSubmitted(true);
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="contact__layout">
          <div className="contact__left">
            <div className="section-label">Contact</div>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 16px' }}>
              Ready to
              <br />
              <span style={{ color: 'var(--clr-primary)' }}>transform</span>
              <br />
              your commute?
            </h2>
            <p className="section-sub" style={{ textAlign: 'left', margin: 0 }}>
              Talk to our team about city-wide deployments, enterprise plans, or just say hello.
            </p>

            <div className="contact__info">
              {[
                { icon: '📧', label: 'Email us', value: 'hello@trams.io' },
                { icon: '🌍', label: 'Partnerships', value: 'partners@trams.io' },
                { icon: '📞', label: 'Call us', value: '+1 (800) TRAMS-IO' },
              ].map((item, i) => (
                <div key={i} className="contact__info-item">
                  <span className="contact__info-icon">{item.icon}</span>
                  <div>
                    <div className="contact__info-label">{item.label}</div>
                    <div className="contact__info-value">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact__form-wrap">
            {submitted ? (
              <div className="contact__success">
                <span className="contact__success-icon">✓</span>
                <h3>Message received!</h3>
                <p>We'll get back to you within one business day.</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label>Full Name</label>
                    <input
                      name="name"
                      type="text"
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="contact__field">
                    <label>Email Address</label>
                    <input
                      name="email"
                      type="email"
                      placeholder="jane@company.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="contact__field">
                  <label>Message</label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your city, use case, or just say hi..."
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                  />
                </div>
                <button type="submit" className="btn btn--primary contact__submit">
                  Send Message
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M2 8h12M10 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
