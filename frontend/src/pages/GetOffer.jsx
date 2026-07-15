import { useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';

function OfferLayout({ headline, subtext, gradient, children }) {
  return (
    <>
      <div style={{
        minHeight: '220px',
        backgroundImage: `${gradient}, url(https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1400&auto=format&fit=crop)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center',
        padding: '60px 20px 40px',
        marginTop: 37,
      }}>
        <div>
          <h1 style={{ color: '#fff', fontWeight: 800, fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: 12 }}>{headline}</h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', maxWidth: 560, margin: '0 auto' }}>{subtext}</p>
        </div>
      </div>
      <div style={{ maxWidth: 560, margin: '40px auto', padding: '0 20px 80px' }}>
        <div style={{ background: '#fff', borderRadius: 12, padding: '40px', boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }}>
          {children}
        </div>
      </div>
    </>
  );
}

function OfferForm({ color, prospectId, notes, buttonText }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setSuccess(''); setError('');
    try {
      const res = await api.post('/api/schedulerequest', { ...form, prospectId: prospectId || null, notes });
      if (res.status === 200) {
        setSubmitted(true);
        setSuccess('Thank you! Your request has been submitted.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    }
  };

  if (submitted) {
    return (
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ color: '#28a745' }}>Thank You!</h2>
        <p style={{ color: '#666' }}>Your request has been submitted. We will contact you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
      {prospectId && <input type="hidden" name="prospectId" value={prospectId} />}
      {success && <div style={{ background: '#d4edda', color: '#155724', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: '0.9rem' }}>{success}</div>}
      {error && <div style={{ background: '#f8d7da', color: '#721c24', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: '0.9rem' }}>{error}</div>}
      <div style={{ marginBottom: 14 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', color: '#666', marginBottom: 6 }}>Name</label>
        <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={onChange} required
          style={{ width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: 8, fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' }} />
      </div>
      <div style={{ marginBottom: 14 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', color: '#666', marginBottom: 6 }}>Email</label>
        <input type="email" name="email" placeholder="your@company.com" value={form.email} onChange={onChange} required
          style={{ width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: 8, fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' }} />
      </div>
      <div style={{ marginBottom: 20 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', color: '#666', marginBottom: 6 }}>Phone</label>
        <input type="tel" name="phone" placeholder="(512) 000-0000" value={form.phone} onChange={onChange}
          style={{ width: '100%', padding: '10px 14px', border: '1px solid #ddd', borderRadius: 8, fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' }} />
      </div>
      <div style={{ textAlign: 'center' }}>
        <button type="submit"
          style={{ background: color, color: color === '#52DEA1' ? '#000' : '#fff', border: 'none', borderRadius: 50, padding: '12px 28px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', width: '100%' }}>
          {buttonText}
        </button>
      </div>
      <p style={{ textAlign: 'center', fontSize: '0.78rem', color: '#999', marginTop: 12 }}>
        We respect your privacy. Your information will not be shared.
      </p>
    </form>
  );
}

export function GetOffer() {
  const { prospectId } = useParams();
  return (
    <>
      <title>Affiguru - Get Offer</title>
      <OfferLayout
        headline="Save $500 on Your New Website or App"
        subtext="Claim your limited-time offer today and let Affiguru build the tools your business needs to grow."
        gradient="linear-gradient(rgba(58,227,208,0.75), rgba(3,139,241,0.75))">
        <h2 style={{ color: '#28a745', textAlign: 'center' }}>Get Your $500 Off Now</h2>
        {prospectId && <p style={{ textAlign: 'center', color: '#666' }}>Special offer for prospect ID: <strong>{prospectId}</strong></p>}
        <p style={{ textAlign: 'center', color: '#555' }}>Your <strong>$500 off offer</strong> is still here, but only for a short time. Fill out the form below to get started.</p>
        <OfferForm color="#28a745" prospectId={prospectId} notes="Get Offer Page" buttonText="Claim My $500 Off" />
      </OfferLayout>
    </>
  );
}

export function ClaimOffer() {
  const { prospectId } = useParams();
  return (
    <>
      <title>Affiguru - Claim Offer</title>
      <OfferLayout
        headline="Save $500 on Your New Website or App"
        subtext="Claim your limited-time offer today and let Affiguru build the tools your business needs to grow."
        gradient="linear-gradient(rgba(0,123,255,0.75), rgba(3,139,241,0.75))">
        <h2 style={{ color: '#007BFF', textAlign: 'center' }}>Claim Your $500 Off</h2>
        {prospectId && <p style={{ textAlign: 'center', color: '#666' }}>Special offer for prospect ID: <strong>{prospectId}</strong></p>}
        <p style={{ textAlign: 'center', color: '#555' }}>Thank you for clicking! You can save <strong>$500</strong> on your new website, app, or software project.</p>
        <OfferForm color="#007BFF" prospectId={prospectId} notes="Claim Offer Page" buttonText="Claim My $500 Off" />
      </OfferLayout>
    </>
  );
}

export function FinalReminder() {
  const { prospectId } = useParams();
  return (
    <>
      <title>Affiguru - Final Offer</title>
      <OfferLayout
        headline="Save $500 on Your New Website or App"
        subtext="This is your final chance to claim $500 off your project."
        gradient="linear-gradient(rgba(220,53,69,0.85), rgba(82,222,161,0.7))">
        <h2 style={{ color: '#dc3545', textAlign: 'center' }}>Final Reminder — $500 Off Ends Soon</h2>
        {prospectId && <p style={{ textAlign: 'center', color: '#666' }}>Special offer for prospect ID: <strong>{prospectId}</strong></p>}
        <p style={{ textAlign: 'center', color: '#555' }}>This is your <strong>final chance</strong> to claim <strong>$500 off</strong> your new website, app, or software project.</p>
        <OfferForm color="#dc3545" prospectId={prospectId} notes="Final Offer Page" buttonText="Claim My $500 Off" />
      </OfferLayout>
    </>
  );
}

export default GetOffer;
