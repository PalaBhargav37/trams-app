import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg-grid" aria-hidden="true" />
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__glow hero__glow--2" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          <span>Now live in 12+ cities</span>
        </div>

        <h1 className="hero__title">
          The future of
          <br />
          <span className="hero__title-accent">urban transit</span>
          <br />
          is here.
        </h1>

        <p className="hero__subtitle">
          Trams is a smart, sustainable transport platform connecting commuters to
          modern tram networks — with real-time tracking, seamless payments, and zero friction.
        </p>

        <div className="hero__cta">
          <a href="#features" className="btn btn--primary hero__cta-main">
            Explore Features
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#how-it-works" className="btn btn--outline">
            See How It Works
          </a>
        </div>

        <div className="hero__stats">
          {[
            { value: '2.4M+', label: 'Monthly Riders' },
            { value: '98.7%', label: 'On-time Rate' },
            { value: '12', label: 'Cities Served' },
            { value: '0g', label: 'CO₂ Emissions' },
          ].map(stat => (
            <div key={stat.label} className="hero__stat">
              <span className="hero__stat-value">{stat.value}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__tram-card">
          <div className="hero__tram-card-header">
            <span className="hero__tram-status" />
            <span className="hero__tram-line">Line 04 · Central</span>
            <span className="hero__tram-eta">2 min</span>
          </div>
          <div className="hero__tram-route">
            <div className="hero__route-dot hero__route-dot--active" />
            <div className="hero__route-track">
              <div className="hero__route-progress" />
            </div>
            <div className="hero__route-dot" />
          </div>
          <div className="hero__tram-stops">
            <span>City Square</span>
            <span>Riverside Hub</span>
          </div>
          <div className="hero__tram-meta">
            <span>🚃 4 cars · 62 seats available</span>
          </div>
        </div>
      </div>
    </section>
  );
}
