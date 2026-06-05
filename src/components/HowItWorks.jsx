import React from 'react';
import './HowItWorks.css';

const steps = [
  {
    num: '01',
    title: 'Download the App',
    desc: 'Available on iOS and Android. Set up your profile and preferred stations in under two minutes.',
  },
  {
    num: '02',
    title: 'Plan Your Journey',
    desc: 'Enter your destination. The app finds the fastest tram route, shows real-time arrivals, and suggests connections.',
  },
  {
    num: '03',
    title: 'Tap & Board',
    desc: 'Tap your phone on the reader at the platform. Your ticket is generated automatically — no queues, no kiosks.',
  },
  {
    num: '04',
    title: 'Track & Relax',
    desc: 'Watch your tram on the live map, get seat suggestions, and receive your stop alert before you need to move.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="how section">
      <div className="container">
        <div className="how__layout">
          <div className="how__left">
            <div className="section-label">How It Works</div>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 16px' }}>
              Up and running
              <br />
              in 4 steps
            </h2>
            <p className="section-sub" style={{ textAlign: 'left', margin: 0, maxWidth: 380 }}>
              From download to destination, Trams is designed to be frictionless. Here's how a typical journey looks.
            </p>

            <div className="how__phone">
              <div className="how__phone-screen">
                <div className="how__phone-header">
                  <span className="how__phone-time">09:24</span>
                  <span className="how__phone-status">●●●</span>
                </div>
                <div className="how__phone-map">
                  <div className="how__phone-tram" />
                  <div className="how__phone-route" />
                </div>
                <div className="how__phone-card">
                  <div className="how__phone-card-line">Line 04 · 1 min away</div>
                  <div className="how__phone-card-bar">
                    <div className="how__phone-card-fill" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="how__steps">
            {steps.map((step, i) => (
              <div key={i} className="how__step" style={{ '--delay': `${i * 0.1}s` }}>
                <div className="how__step-num">{step.num}</div>
                <div className="how__step-content">
                  <h3 className="how__step-title">{step.title}</h3>
                  <p className="how__step-desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
