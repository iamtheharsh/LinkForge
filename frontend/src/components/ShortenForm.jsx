import React, { useState } from 'react';
import { Link2, Clock, Calendar, Zap, Loader2 } from 'lucide-react';
import { validateUrl } from '../utils/validateUrl';

export default function ShortenForm({ onShortenSuccess }) {
  const [url, setUrl] = useState('');
  const [expiresIn, setExpiresIn] = useState('never');
  const [customDate, setCustomDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Live validation
  const isValidUrl = url === '' || validateUrl(url);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url) {
      setError('Please paste a destination URL.');
      return;
    }
    if (!validateUrl(url)) {
      setError('Invalid URL format. Please start with http:// or https://');
      return;
    }

    setLoading(true);
    setError('');

    // Construct final expiration value
    let expirationValue = expiresIn;
    if (expiresIn === 'custom') {
      if (!customDate) {
        setError('Please pick a custom date and time.');
        setLoading(false);
        return;
      }
      // Convert to ISO Date String
      expirationValue = new Date(customDate).toISOString();
    }

    try {
      const response = await onShortenSuccess(url, expirationValue);
      setUrl('');
      setExpiresIn('never');
      setCustomDate('');
    } catch (err) {
      setError(err.message || 'An error occurred during link generation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="shorten-form" className="shorten-section">
      <div className="container">
        <div className="form-card">
          <form onSubmit={handleSubmit} className="shorten-form">
            <div className="form-group">
              <label className="form-label" htmlFor="long-url">Destination URL</label>
              <div className="input-container">
                <Link2 className="input-icon-left" size={18} />
                <input
                  id="long-url"
                  type="text"
                  placeholder="https://example.com/very-long-link-destination-slug"
                  className="form-input"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  disabled={loading}
                />
              </div>
              {url !== '' && !isValidUrl && (
                <div className="feedback-error">URL must start with http:// or https://</div>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="expiry-select">Expiration Control</label>
                <div className="input-container">
                  <Clock className="input-icon-left" size={18} />
                  <select
                    id="expiry-select"
                    className="form-select"
                    value={expiresIn}
                    onChange={(e) => {
                      setExpiresIn(e.target.value);
                      setError('');
                    }}
                    disabled={loading}
                  >
                    <option value="never">Never (Permanent Link)</option>
                    <option value="1h">1 Hour</option>
                    <option value="1d">1 Day</option>
                    <option value="7d">7 Days</option>
                    <option value="30d">30 Days</option>
                    <option value="custom">Custom Date & Time</option>
                  </select>
                </div>
              </div>

              {expiresIn === 'custom' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="custom-date">Pick Expiry Date & Time</label>
                  <div className="input-container">
                    <Calendar className="input-icon-left" size={18} />
                    <input
                      id="custom-date"
                      type="datetime-local"
                      className="form-input"
                      style={{ paddingLeft: '2.75rem' }}
                      value={customDate}
                      onChange={(e) => setCustomDate(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                </div>
              )}
            </div>

            {error && <div className="feedback-error" style={{ textAlign: 'center', marginTop: '0.5rem' }}>{error}</div>}

            <button
              type="submit"
              className="btn"
              disabled={loading || !isValidUrl || url === ''}
              style={{ marginTop: '0.5rem' }}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                  <span>Forging Link...</span>
                </>
              ) : (
                <>
                  <Zap size={18} />
                  <span>Forge Short URL</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
      
      {/* Mini keyframe styling inside component for loaders */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
