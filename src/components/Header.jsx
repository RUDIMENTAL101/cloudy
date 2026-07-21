import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;
  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    closeMenu();
    await logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          <svg className="header__logo-mark" width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <path
              d="M7 18a4.5 4.5 0 0 1-.7-8.94A5.5 5.5 0 0 1 17.1 7.1a4.75 4.75 0 0 1 1.9 9.15"
              stroke="var(--cyan-700)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"
            />
            <path
              className="header__logo-drip"
              d="M13 19c0 1.2-.9 2.2-2 2.2s-2-1-2-2.2c0-1.2 2-3.4 2-3.4s2 2.2 2 3.4Z"
              fill="var(--cyan-400)"
            />
          </svg>
          <span className="header__logo-text">Cloudy</span>
        </Link>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          <Link to="/" className={`header__link ${isActive('/') ? 'header__link--active' : ''}`} onClick={closeMenu}>Home</Link>
          <Link to="/about" className={`header__link ${isActive('/about') ? 'header__link--active' : ''}`} onClick={closeMenu}>About</Link>

          {user ? (
            <>
              <Link to="/dashboard" className={`header__link ${isActive('/dashboard') ? 'header__link--active' : ''}`} onClick={closeMenu}>Dashboard</Link>
              <div className="header__user">
                <span className="header__user-name">{user.displayName || user.email}</span>
                <button className="header__btn header__btn--ghost" onClick={handleLogout}>Log out</button>
              </div>
            </>
          ) : (
            <Link to="/login" className="header__btn header__btn--solid" onClick={closeMenu}>Log in</Link>
          )}
        </nav>

        <button
          className={`header__toggle ${menuOpen ? 'header__toggle--open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
