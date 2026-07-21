import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <div>
          <h3>Cloudy</h3>
          <p>All your files, in one place.</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul className="footer__links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4>Contact Information</h4>
          <ul className="footer__links footer__links--contact">
            <li>Email: info@cloudy.com</li>
            <li>Phone: +256 706 777 777</li>
            <li>Location: Kampala, Uganda</li>
          </ul>
        </div>
      </div>

      <div className="footer__inner">
        <span className="footer__brand">Cloudy</span>
        <span className="footer__note">All rights reserved. Developed with 🧡 by ayah.</span>
        <span className="footer__copy">© {new Date().getFullYear()} Cloudy</span>
      </div>
    </footer>
  );
}
