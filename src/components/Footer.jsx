import React from 'react';
import './Footer.css';

const links = {
  Product: ['Features', 'How It Works', 'Pricing', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Support: ['Help Centre', 'Contact', 'Status', 'Privacy Policy'],
  Cities: ['Mumbai', 'Milan', 'Lyon', 'Berlin', 'Singapore'],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">⬡</span>
              <span>TRAMS</span>
            </div>
            <p className="footer__tagline">
              Modern transport for modern cities. Zero emissions, zero friction, total connection.
            </p>
            <div className="footer__social">
              {['𝕏', 'in', 'ig'].map(s => (
                <a key={s} href="#" className="footer__social-link">{s}</a>
              ))}
            </div>
          </div>

          <div className="footer__links">
            {Object.entries(links).map(([group, items]) => (
              <div key={group} className="footer__link-group">
                <div className="footer__link-heading">{group}</div>
                <ul>
                  {items.map(item => (
                    <li key={item}><a href="#">{item}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Trams Technologies, Inc. All rights reserved.</span>
          <div className="footer__bottom-links">
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
