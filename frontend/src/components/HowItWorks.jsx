import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Paste Long URL',
      desc: 'Input destination link and specify an optional expiration date-time control.'
    },
    {
      num: '02',
      title: 'Generate Short ID',
      desc: 'Our Node.js API generates a cryptographically secure 8-character unique Nano ID.'
    },
    {
      num: '03',
      title: 'Store & Generate QR',
      desc: 'Saves link mapping to MongoDB and compiles a PNG QR code dynamically on disk.'
    },
    {
      num: '04',
      title: 'Redirect & Track',
      desc: 'Redirects users via HTTP 302 while incrementing analytics or returns HTTP 410 if expired.'
    }
  ];

  return (
    <section id="how-it-works" className="how-it-works">
      <div className="container">
        <h2 className="section-title">How LinkForge Works</h2>
        <div className="steps-grid">
          {steps.map((step) => (
            <div key={step.num} className="step-card">
              <div className="step-num">{step.num}</div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Tiny System Architecture Strip */}
        <div className="architecture-strip">
          <div className="arch-node">Client Browser</div>
          <ArrowRight className="arch-arrow" size={16} />
          <div className="arch-node">Express API</div>
          <ArrowRight className="arch-arrow" size={16} />
          <div className="arch-node">MongoDB Atlas</div>
          <ArrowRight className="arch-arrow" size={16} />
          <div className="arch-node">Click Analytics</div>
        </div>
      </div>
    </section>
  );
}
