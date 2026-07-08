import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Download, BarChart3, ExternalLink, Check, Calendar } from 'lucide-react';
import { formatDate } from '../utils/formatDate';

export default function ResultCard({ result }) {
  const [copied, setCopied] = useState(false);

  // Extract short ID from shortened link
  const shortId = result.shortURL.split('/').pop();

  const handleCopy = () => {
    navigator.clipboard.writeText(result.shortURL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQR = async () => {
    try {
      const response = await fetch(result.qrCode);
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
      // Fallback: Open in new tab
      window.open(result.qrCode, '_blank');
    }
  };

  return (
    <section className="container result-section">
      <div className="result-card">
        <div className="result-main">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span className="form-label" style={{ color: 'var(--text-muted)' }}>Original Destination</span>
            <div style={{
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              wordBreak: 'break-all',
              backgroundColor: 'var(--bg-tertiary)',
              padding: '0.5rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid var(--border)'
            }}>
              {result.originalURL}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginTop: '0.5rem' }}>
            <span className="form-label">Forged Short URL</span>
            <div className="result-url-display">
              <span className="result-short-url">{result.shortURL}</span>
              <button onClick={handleCopy} className="icon-btn" title="Copy URL" aria-label="Copy URL">
                {copied ? <Check size={18} color="var(--success)" /> : <Copy size={18} />}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
            <Calendar size={16} />
            <span>Expires: <strong>{formatDate(result.expiresAt)}</strong></span>
            {result.expiresAt && new Date(result.expiresAt) > new Date() && (
              <span className="badge-status badge-active" style={{ marginLeft: 'auto' }}>Active</span>
            )}
            {result.expiresAt && new Date(result.expiresAt) <= new Date() && (
              <span className="badge-status badge-expired" style={{ marginLeft: 'auto' }}>Expired</span>
            )}
          </div>

          <div className="result-btn-group">
            <a href={result.shortURL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <ExternalLink size={16} />
              <span>Visit Link</span>
            </a>
            <Link to={`/analytics/${shortId}`} className="btn" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <BarChart3 size={16} />
              <span>Analytics</span>
            </Link>
          </div>
        </div>

        <div className="result-qr">
          <span className="form-label" style={{ alignSelf: 'flex-start' }}>QR CODE</span>
          <div className="qr-image-wrapper">
            <img src={result.qrCode} alt="Forged Link QR Code" className="qr-image" />
          </div>
          <button onClick={handleDownloadQR} className="btn btn-secondary" style={{ width: '100%', padding: '0.6rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
            <Download size={14} />
            <span>Download PNG</span>
          </button>
        </div>
      </div>
    </section>
  );
}
