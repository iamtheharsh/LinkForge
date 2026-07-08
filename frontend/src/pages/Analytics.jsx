import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnalyticsHeader from '../components/AnalyticsHeader';
import StatsGrid from '../components/StatsGrid';
import ClicksChart from '../components/ClicksChart';
import TimelineList from '../components/TimelineList';
import { getAnalytics } from '../services/api';
import { Loader2, AlertCircle } from 'lucide-react';

export default function Analytics({ theme, toggleTheme }) {
  const { shortId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError('');
      try {
        const result = await getAnalytics(shortId);
        setData(result);
      } catch (err) {
        setError(err.message || 'Failed to fetch click analytics.');
      } finally {
        setLoading(false);
      }
    }

    if (shortId) {
      fetchData();
    }
  }, [shortId]);

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="container analytics-page" style={{ flex: 1 }}>
        {loading && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '400px',
            gap: '1rem',
            color: 'var(--text-secondary)'
          }}>
            <Loader2 size={36} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
            <span>Retrieving click data for /{shortId}...</span>
          </div>
        )}

        {error && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '400px',
            gap: '1.5rem',
            maxWidth: '480px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <AlertCircle size={48} color="var(--danger)" />
            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Unable to load analytics</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{error}</p>
            </div>
            <Link to="/" className="btn">
              <span>Return Home</span>
            </Link>
          </div>
        )}

        {!loading && !error && data && (
          <div style={{ animation: 'slideUp 0.3s ease-out' }}>
            <AnalyticsHeader 
              shortId={shortId} 
              expiresAt={data.expiresAt} 
              qrCodeUrl={data.qrCodeURL} 
            />

            <StatsGrid 
              totalClicks={data.totalClicks || 0} 
              expiresAt={data.expiresAt} 
              createdAt={data.createdAt} 
            />

            <div className="analytics-dashboard-grid">
              <ClicksChart analytics={data.analytics || []} />
              <TimelineList analytics={data.analytics || []} />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
