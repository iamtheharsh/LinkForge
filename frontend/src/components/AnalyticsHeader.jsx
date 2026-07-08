import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Download, QrCode } from 'lucide-react';
import { formatDate } from '../utils/formatDate';

export default function AnalyticsHeader({ shortId, expiresAt, qrCodeUrl }) {
  const isExpired = expiresAt && new Date(expiresAt) <= new Date();

  const handleDownloadQR = async () => {
    if (!qrCodeUrl) return;
    try {
      const response = await fetch(qrCodeUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `linkforge-qr-${shortId}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to download QR Code:', err);
      window.open(qrCodeUrl, '_blank');
    }
  };

  return (
    <div style={{ textAlign: 'left', marginBottom: '2rem' }}>
      <Link to="/" className="back-link">
        <ArrowLeft size={16} />
        <span>Back to Shortener</span>
      </Link>

      <div className="analytics-header-card">
        <div className="analytics-header-left">
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span>Analytics for /{shortId}</span>
            {isExpired ? (
              <span className="badge-status badge-expired">Expired</span>
            ) : (
              <span className="badge-status badge-active">Active</span>
            )}
          </h1>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
            <Calendar size={14} />
            <span>Expires: <strong>{formatDate(expiresAt)}</strong></span>
          </p>
        </div>

        {qrCodeUrl && (
          <div className="analytics-header-right">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }}>
              <div style={{ padding: '0.35rem', backgroundColor: 'white', borderRadius: '6px' }}>
                <img src={qrCodeUrl} alt="Short URL QR Code" style={{ width: '48px', height: '48px', display: 'block' }} />
              </div>
              <button 
                onClick={handleDownloadQR} 
                className="icon-btn" 
                title="Download QR Code" 
                style={{ padding: '0.25rem', display: 'flex', gap: '0.25rem', fontSize: '0.75rem', fontWeight: 600 }}
              >
                <Download size={12} />
                <span>QR PNG</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
