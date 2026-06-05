import React, { useState } from 'react';
import './Pricing.css';

const plans = [
  {
    name: 'Casual',
    price: { monthly: 0, yearly: 0 },
    desc: 'For occasional riders who just want real-time info.',
    features: [
      'Live tram tracking',
      'Journey planning',
      'Up to 5 saved routes',
      'Standard notifications',
    ],
    cta: 'Get Started Free',
    highlight: false,
  },
  {
    name: 'Commuter',
    price: { monthly: 9, yearly: 7 },
    desc: 'Built for daily riders who demand the most from their commute.',
    features: [
      'Everything in Casual',
      'Unlimited saved routes',
      'Tap & Go payments',
      'Smart delay alerts',
      'Carbon dashboard',
      'Priority support',
    ],
    cta: 'Start Free Trial',
    highlight: true,
  },
  {
    name: 'Team',
    price: { monthly: 29, yearly: 22 },
    desc: 'For companies managing employee transit and travel budgets.',
    features: [
      'Everything in Commuter',
      'Up to 20 team members',
      'Centralised billing',
      'Usage analytics',
      'Admin dashboard',
      'Dedicated account manager',
    ],
    cta: 'Contact Sales',
    highlight: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="pricing section">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Pricing</div>
          <h2 className="section-title">Simple, transparent pricing</h2>
          <p className="section-sub">No hidden fees. No long-term contracts. Switch plans any time.</p>
        </div>

        <div className="pricing__toggle">
          <span className={!yearly ? 'pricing__toggle-label--active' : ''}>Monthly</span>
          <button
            className={`pricing__toggle-btn ${yearly ? 'pricing__toggle-btn--on' : ''}`}
            onClick={() => setYearly(v => !v)}
            aria-label="Toggle billing period"
          >
            <span className="pricing__toggle-thumb" />
          </button>
          <span className={yearly ? 'pricing__toggle-label--active' : ''}>
            Yearly
            <span className="pricing__save-badge">Save 22%</span>
          </span>
        </div>

        <div className="pricing__grid">
          {plans.map((plan, i) => (
            <div key={i} className={`pricing-card ${plan.highlight ? 'pricing-card--highlight' : ''}`}>
              {plan.highlight && <div className="pricing-card__popular">Most Popular</div>}
              <div className="pricing-card__top">
                <h3 className="pricing-card__name">{plan.name}</h3>
                <div className="pricing-card__price">
                  {plan.price.monthly === 0 ? (
                    <span className="pricing-card__amount">Free</span>
                  ) : (
                    <>
                      <span className="pricing-card__currency">$</span>
                      <span className="pricing-card__amount">
                        {yearly ? plan.price.yearly : plan.price.monthly}
                      </span>
                      <span className="pricing-card__period">/mo</span>
                    </>
                  )}
                </div>
                <p className="pricing-card__desc">{plan.desc}</p>
              </div>

              <ul className="pricing-card__features">
                {plan.features.map((f, j) => (
                  <li key={j}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8l3.5 3.5L13 5" stroke={plan.highlight ? '#e8ff47' : '#22d87a'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <button className={`btn pricing-card__cta ${plan.highlight ? 'btn--primary' : 'btn--outline'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
