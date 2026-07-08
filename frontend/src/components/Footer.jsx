import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <span>LinkForge © {new Date().getFullYear()} — Developer Utility SaaS</span>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#features" className="nav-link" style={{ fontSize: '0.8rem' }}>Features</a>
          <a href="#how-it-works" className="nav-link" style={{ fontSize: '0.8rem' }}>How It Works</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="nav-link" style={{ fontSize: '0.8rem' }}>GitHub</a>
        </div>
      </div>
    </footer>
  );
}
