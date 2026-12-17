// web/src/components/Header.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './Button';
import lionLinkLogo from '../assets/lionlink-logo.svg';

export function Header({ onOpenEnquiry }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <img src={lionLinkLogo} alt="LionLink logo" className="logo-icon" />
          <span>LionLink</span>
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#enquiry">Contact</a>
          <Button onClick={onOpenEnquiry}>Enquire Now</Button>
        </nav>
      </div>
    </header>
  );
}
