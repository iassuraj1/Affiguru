import { useState } from 'react';
import api from '../api/axios';

export default function Unsubscribe() {
  const [email, setEmail] = useState('');
  const [unsubscribe, setUnsubscribe] = useState(true);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    setSuccess(''); setError('');
    try {
      const res = await api.post('/api/subscribe', {
        email,
        subscribeFlag: !unsubscribe,
        unsubscribeFlag: unsubscribe,
      });
      if (res.status === 200) {
        setSuccess('Your preferences have been updated.');
        setEmail('');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <>
      <title>Affiguru - Unsubscribe</title>
      <div className="unsub-page">
        <div className="container">
          <div className="unsub-card">
            <h2 style={{ textAlign: 'center', fontWeight: 800, color: '#fff', marginBottom: 8 }}>Manage Your Email Preferences</h2>
            <p style={{ textAlign: 'center', color: 'var(--ddc-muted)', marginBottom: 28, fontSize: '0.9rem' }}>
              Update your subscription status below. You can unsubscribe from all Affiguru emails or re-enable communications at any time.
            </p>

            {success && <div className="alert alert-success">{success}</div>}
            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                <input
                  type="checkbox"
                  id="unsub-check"
                  checked={unsubscribe}
                  onChange={e => setUnsubscribe(e.target.checked)}
                  style={{ width: 16, height: 16, cursor: 'pointer' }}
                />
                <label htmlFor="unsub-check" style={{ color: 'var(--ddc-muted)', fontSize: '0.9rem', cursor: 'pointer' }}>
                  Unsubscribe me from all emails
                </label>
              </div>
              <button type="submit" className="btn w-full" style={{ justifyContent: 'center', background: '#dc3545', color: '#fff' }}>
                Update Preferences
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
