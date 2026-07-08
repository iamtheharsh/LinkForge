import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, Github, Link2, Zap } from 'lucide-react';

export default function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="logo">
          {/* Custom SVG logo: Chain link (blue gradient) + Lightning bolt */}
          <svg className="logo-svg" viewBox="0 0 450 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
            {/* Left loop of the chain link */}
            <path d="M150 70H230C250 70 270 85 270 105C270 125 250 140 230 140H200" stroke="url(#logoGrad)" strokeWidth="42" strokeLinecap="round" />
            {/* Right loop of the chain link */}
            <path d="M300 230H220C200 230 180 215 180 195C180 175 200 160 220 160H250" stroke="#1e293b" strokeWidth="42" strokeLinecap="round" />
            {/* Lightning bolt in the center */}
            <path d="M240 105L215 155H245L220 205" stroke="#3b82f6" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>LinkForge</span>
        </Link>
        <div className="nav-links">
          <a href="#features" className="nav-link">Features</a>
          <a href="#how-it-works" className="nav-link">How It Works</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Github size={16} />
            <span>GitHub</span>
          </a>
          <button onClick={toggleTheme} className="icon-btn" title="Toggle Theme" aria-label="Toggle Theme">
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
