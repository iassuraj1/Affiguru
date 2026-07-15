import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setSuccess(''); setError('');
    try {
      const res = await api.post('/api/subscribe', { email, subscribeFlag: true, unsubscribeFlag: false });
      if (res.status === 200) {
        setSuccess("You're signed up!");
        setEmail('');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <footer className="ddc-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-brand">Affiguru</div>
            <p className="footer-tagline">Big Tech Solutions on a Small Business Budget.</p>
            <ul className="footer-contact-list">
              <li>📍 Floor 1010, Gaur City Mall, Greater Noida</li>
              <li>📞 <a href="tel:+919871712192">+91 98717 12192</a></li>
              <li>✉️ <a href="mailto:affiguru@gmail.com">affiguru@gmail.com</a></li>
              <li>🌐 <a href="https://affiguru.com">https://affiguru.com</a></li>
            </ul>
          </div>

          {/* Navigate */}
          <div>
            <div className="footer-heading">Navigate</div>
            <ul className="footer-links">
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/unsubscribe">Unsubscribe</Link></li>
            </ul>
          </div>

          {/* Subscribe */}
          <div>
            <div className="footer-heading">Subscribe</div>
            <form onSubmit={handleSubscribe} className="footer-subscribe-form">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-mint btn-sm">Subscribe</button>
            </form>
            {success && <div className="alert alert-success" style={{ marginTop: 8, fontSize: '0.82rem' }}>{success}</div>}
            {error && <div className="alert alert-error" style={{ marginTop: 8, fontSize: '0.82rem' }}>{error}</div>}

          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Affiguru, LLC</span>
          <span>v2.7</span>
        </div>
      </div>
    </footer>
  );
}
