import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function ClicksChart({ analytics }) {
  // Aggregate click timestamps by date
  const getChartData = () => {
    if (!analytics || analytics.length === 0) return [];

    const clicksMap = {};
    // Sort analytics ascending
    const sorted = [...analytics].sort((a, b) => a.timestamp - b.timestamp);

    sorted.forEach((item) => {
      const date = new Date(item.timestamp);
      // Group by format "MMM DD" (e.g., "Jul 08")
      const label = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      clicksMap[label] = (clicksMap[label] || 0) + 1;
    });

    return Object.keys(clicksMap).map((key) => ({
      date: key,
      Clicks: clicksMap[key],
    }));
  };

  const data = getChartData();

  return (
    <div className="chart-card">
      <h3 className="card-title">Clicks Over Time</h3>
      {data.length === 0 ? (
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
          No click data recorded yet.
        </div>
      ) : (
        <div style={{ width: '100%', height: '240px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                stroke="var(--text-muted)" 
                fontSize={11}
                tickLine={false} 
              />
              <YAxis 
                stroke="var(--text-muted)" 
                fontSize={11}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--bg-secondary)', 
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                  borderRadius: '6px',
                  fontSize: '0.85rem'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="Clicks" 
                stroke="var(--accent)" 
                strokeWidth={2}
                dot={{ fill: 'var(--accent)', strokeWidth: 1 }}
                activeDot={{ r: 6 }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
