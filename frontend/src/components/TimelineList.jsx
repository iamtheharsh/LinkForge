import React from 'react';
import { formatDate } from '../utils/formatDate';
import { Clock } from 'lucide-react';

export default function TimelineList({ analytics }) {
  // Sort timestamps descending (newest first)
  const getTimeline = () => {
    if (!analytics) return [];
    return [...analytics].sort((a, b) => b.timestamp - a.timestamp);
  };

  const timelineItems = getTimeline();

  return (
    <div className="timeline-card">
      <h3 className="card-title">Recent Activity</h3>
      {timelineItems.length === 0 ? (
        <div style={{
          height: '240px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-secondary)',
          backgroundColor: 'var(--bg-tertiary)',
          border: '1px dashed var(--border)',
          borderRadius: 'var(--radius-md)'
        }}>
          No recent redirect activity.
        </div>
      ) : (
        <div className="timeline-list">
          {timelineItems.map((item, index) => (
            <div key={item._id || index} className="timeline-item">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={14} color="var(--text-muted)" />
                <span className="timeline-time">{formatDate(item.timestamp)}</span>
              </div>
              <span className="timeline-status" style={{ color: 'var(--success)' }}>
                Redirected
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
