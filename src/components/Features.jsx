import React from 'react';
import './Features.css';

const features = [
  {
    icon: '🗺️',
    title: 'Real-Time Tracking',
    desc: 'See exactly where every tram is, down to the second. Live maps, arrival countdowns, and crowd density — all in your pocket.',
    tag: 'Live',
  },
  {
    icon: '💳',
    title: 'Tap & Go Payments',
    desc: 'Link your card once and never fumble for change again. Automatic fare calculation, receipt on your phone.',
    tag: 'Seamless',
  },
  {
    icon: '🔔',
    title: 'Smart Alerts',
    desc: 'Personalised notifications for your commute. Delays, platform changes, and service updates — before you even leave home.',
    tag: 'Proactive',
  },
  {
    icon: '♿',
    title: 'Accessible by Design',
    desc: 'Step-free journey planning, audio announcements, and high-contrast mode built in — not bolted on.',
    tag: 'Inclusive',
  },
  {
    icon: '🌱',
    title: 'Carbon Dashboard',
    desc: 'Track the CO₂ you\'ve saved compared to driving. See your green impact over weeks, months, and years.',
    tag: 'Sustainable',
  },
  {
    icon: '🔗',
    title: 'Multimodal Connections',
    desc: 'Trams, buses, and bikes — one app, one ticket. Seamless last-mile integration with partner networks.',
    tag: 'Connected',
  },
];

export default function Features() {
  return (
    <section id="features" className="features section">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Features</div>
          <h2 className="section-title">
            Everything you need for
            <br />a smarter commute
          </h2>
          <p className="section-sub">
            Designed for daily riders, built for every city. Trams turns fragmented urban transit into one smooth, intelligent experience.
          </p>
        </div>

        <div className="features__grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i} style={{ '--delay': `${i * 0.08}s` }}>
              <div className="feature-card__top">
                <span className="feature-card__icon">{f.icon}</span>
                <span className="feature-card__tag">{f.tag}</span>
              </div>
              <h3 className="feature-card__title">{f.title}</h3>
              <p className="feature-card__desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
