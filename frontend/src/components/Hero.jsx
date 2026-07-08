import React from 'react';
import { ArrowRight, Link, BarChart2, QrCode } from 'lucide-react';

export default function Hero() {
  return (
    <section className="container hero">
      <div className="hero-left">
        <div className="hero-tag">
          <Zap size={14} />
          <span>Speed & Analytics Integrated</span>
        </div>
        <h1 className="hero-title">
          Short links.<br />
          QR codes.<br />
          <span>Expiry control.</span>
        </h1>
        <p className="hero-subtitle">
          Create trackable links in seconds. Optimize your connections with real-time analytics and expiration options.
        </p>
        <a href="#shorten-form" className="btn">
          <span>Get Started Forging</span>
          <ArrowRight size={18} />
        </a>
      </div>
      <div className="hero-right">
        {/* Floating Preview Card Mockup */}
        <div className="mockup-card">
          <div className="mockup-header">
            <div className="mockup-dots">
              <div className="mockup-dot"></div>
              <div className="mockup-dot"></div>
              <div className="mockup-dot"></div>
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>PREVIEW</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Destination URL</span>
            <div className="mockup-body">https://github.com/expressjs/express/pulls/1042</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Shortened Link</span>
              <div className="mockup-body" style={{ color: 'var(--accent)', fontWeight: 600 }}>linkforge.co/eX91aPz</div>
            </div>
            <div style={{ padding: '0.35rem', backgroundColor: 'white', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <QrCode size={40} color="#1e293b" />
            </div>
          </div>
          
          {/* Subtle overlay chart/analytics chip */}
          <div className="mockup-chart-chip">
            <BarChart2 size={16} color="var(--chart-blue)" />
            <span style={{ color: 'var(--text-primary)' }}>1,432 clicks</span>
            <span style={{ color: 'var(--success)', fontSize: '0.75rem' }}>+12%</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// Inline helper for Zap icon so we do not crash if it is not exported from React Router
function Zap({ size }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  );
}
