import React from 'react';
import { FastForward, QrCode, ShieldAlert } from 'lucide-react';

export default function FeatureCards() {
  const cards = [
    {
      id: 1,
      icon: <FastForward size={20} />,
      title: 'Fast Redirection',
      desc: 'Optimized lookups direct users to target destinations in milliseconds, keeping bounce rates low.'
    },
    {
      id: 2,
      icon: <QrCode size={20} />,
      title: 'Static QR Codes',
      desc: 'PNG QR codes generated on the server immediately upon URL creation. Ready to print or share instantly.'
    },
    {
      id: 3,
      icon: <ShieldAlert size={20} />,
      title: 'Expiration Control',
      desc: 'Set automatic expiration durations (1h, 1d, 7d, 30d, or custom dates) that return standard HTTP 410 Gone status.'
    }
  ];

  return (
    <section id="features" className="container features">
      <h2 className="section-title">Utility-focused link optimization</h2>
      <div className="features-grid">
        {cards.map((card) => (
          <div key={card.id} className="feature-card">
            <div className="feature-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
