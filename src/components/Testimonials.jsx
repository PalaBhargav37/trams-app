import React from 'react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Priya Nair',
    role: 'Daily Commuter, Mumbai',
    quote: `I used to miss my tram at least twice a week. Now I get a buzz two minutes before it arrives and I've been on time every single day for three months.`,
    avatar: 'PN',
    stars: 5,
  },
  {
    name: 'Marco Bianchi',
    role: 'Product Manager, Milan',
    quote: `The tap-and-go payment is genuinely magic. I didn't realise how much mental energy ticketing was taking until I stopped doing it.`,
    avatar: 'MB',
    stars: 5,
  },
  {
    name: 'Sophie Laurent',
    role: 'Sustainability Lead, Lyon',
    quote: `The carbon dashboard is what sold me. Seeing that I've saved 140kg of CO₂ this year just by commuting the way I already was — brilliant.`,
    avatar: 'SL',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials section">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Testimonials</div>
          <h2 className="section-title">Loved by commuters worldwide</h2>
          <p className="section-sub">
            Over 2.4 million people have made Trams their daily companion.
            Here's what some of them say.
          </p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-card"
              style={{ '--delay': `${i * 0.1}s` }}
            >
              <div className="testimonial-card__stars">
                {'★'.repeat(t.stars)}
              </div>

              <p className="testimonial-card__quote">
                "{t.quote}"
              </p>

              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">
                  {t.avatar}
                </div>

                <div>
                  <div className="testimonial-card__name">
                    {t.name}
                  </div>

                  <div className="testimonial-card__role">
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}