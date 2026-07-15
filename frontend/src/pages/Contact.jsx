import { useState } from 'react';
import api from '../api/axios';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setSuccess(''); setError(''); setLoading(true);
    try {
      // 1. Save inquiry to database (primary action)
      const res = await api.post('/api/contact', form);
      
      if (res.status === 200) {
        setSuccess('Thank you! We\'ll reach out to you shortly.');
        setForm({ name: '', email: '', phone: '', company: '', message: '' });
      }

      // 2. Send notification via EmailJS (secondary action - don't crash if keys aren't set up yet)
      try {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID, 
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          {
            from_name: form.name,
            reply_to: form.email,
            phone: form.phone,
            company: form.company,
            message: form.message,
          },
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        );
      } catch (emailErr) {
        console.warn("EmailJS failed to send. Don't worry, the message was still saved to the database. Check your Service/Template IDs in .env.", emailErr);
      }
    } catch {
      setError('Something went wrong. Please try again or email us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <title>Affiguru - Contact</title>
      <div className="contact-page">
        <div className="container">
          {/* Header */}
          <div style={{ marginBottom: 48 }}>
            <div className="section-tag">Get In Touch</div>
            <h1 className="section-title">Let's Build Something Together</h1>
            <p className="section-sub">
              Ready to discuss your project? Schedule a free consultation or send us a message — we respond within one business day.
            </p>
          </div>

          <div className="contact-grid">
            {/* Contact Info */}
            <div>
              <div className="contact-info-card">
                <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: 28 }}>Contact Information</h2>

                <div className="contact-info-item">
                  <div className="contact-info-icon">📍</div>
                  <div>
                    <div className="contact-info-label">Location</div>
                    <div className="contact-info-value">Floor 1010, Gaur City Mall, Greater Noida</div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">📞</div>
                  <div>
                    <div className="contact-info-label">Phone</div>
                    <div className="contact-info-value">
                      <a href="tel:+919871712192" style={{ color: 'var(--ddc-accent)' }}>+91 98717 12192</a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">✉️</div>
                  <div>
                    <div className="contact-info-label">Email</div>
                    <div className="contact-info-value">
                      <a href="mailto:affiguru@gmail.com" style={{ color: 'var(--ddc-accent)' }}>affiguru@gmail.com</a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">⏰</div>
                  <div>
                    <div className="contact-info-label">Business Hours</div>
                    <div className="contact-info-value">Mon – Fri: 9:00 AM – 5:00 PM</div>
                  </div>
                </div>
              </div>

              {/* Quick bullets */}
              <div style={{ marginTop: 20, padding: '24px', background: 'rgba(5,141,241,0.08)', border: '1px solid rgba(5,141,241,0.15)', borderRadius: 16 }}>
                <h3 style={{ color: '#000000ff', fontWeight: 700, fontSize: '0.95rem', marginBottom: 16 }}>What to Expect</h3>
                {[
                  '30-minute discovery call at no cost',
                  'Scope, timeline, and budget review',
                  'Custom proposal within 48 hours',
                  'No pressure, no commitment',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, fontSize: '0.88rem', color: 'var(--ddc-muted)' }}>
                    <span style={{ color: 'var(--ddc-mint)', flexShrink: 0 }}>✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-card">
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: 24 }}>Send Us a Message</h2>

              {success && <div className="alert alert-success">{success}</div>}
              {error && <div className="alert alert-error">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Name *</label>
                    <input name="name" type="text" className="form-control" placeholder="Your Name" value={form.name} onChange={onChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email *</label>
                    <input name="email" type="email" className="form-control" placeholder="email" value={form.email} onChange={onChange} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input name="phone" type="tel" className="form-control" placeholder="Phone no" value={form.phone} onChange={onChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Company</label>
                    <input name="company" type="text" className="form-control" placeholder="Company" value={form.company} onChange={onChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea name="message" className="form-control" placeholder="message" value={form.message} onChange={onChange} required rows={5} />
                </div>
                <button type="submit" className="btn btn-primary w-full" style={{ justifyContent: 'center' }} disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
