import React from 'react';
import { formatDate } from '../utils/formatDate';

export default function StatsGrid({ totalClicks, expiresAt, createdAt }) {
  const isExpired = expiresAt && new Date(expiresAt) <= new Date();

  return (
    <section className="stats-grid">
      <div className="stat-card">
        <div className="stat-label">Total Clicks</div>
        <div className="stat-value">{totalClicks}</div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Status</div>
        <div className={`stat-value ${isExpired ? 'expired' : 'active'}`}>
          {isExpired ? 'Expired' : 'Active'}
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Created Date</div>
        <div className="stat-value" style={{ fontSize: '1.25rem', padding: '0.25rem 0' }}>
          {createdAt ? formatDate(createdAt).split(',')[0] : 'N/A'}
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Expiry Date</div>
        <div className="stat-value" style={{ fontSize: '1.25rem', padding: '0.25rem 0' }}>
          {expiresAt ? formatDate(expiresAt).split(',')[0] : 'Never'}
        </div>
      </div>
    </section>
  );
}
