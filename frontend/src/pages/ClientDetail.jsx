import { useParams, useNavigate } from 'react-router-dom';
import { portfolioClients } from '../data/siteData';

const iconMap = {
  'Utilities': '🛡️', 'Energy': '⚡', 'FinTech': '💰',
  'Recreation': '🎣', 'Community': '🏘️', 'HVAC': '❄️',
};

export default function ClientDetail() {
  const { name } = useParams();
  const navigate = useNavigate();
  const client = portfolioClients.find(c => c.name === name);

  if (!client) {
    return (
      <div style={{ textAlign: 'center', padding: '200px 20px' }}>
        <h2 style={{ color: '#fff' }}>Client not found.</h2>
        <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/portfolio')}>
          Back to Portfolio
        </button>
      </div>
    );
  }

  return (
    <>
      <title>Affiguru - {client.company}</title>
      <div className="client-detail-page">
        <div className="container">
          <button className="back-btn" onClick={() => navigate('/portfolio')}>
            ← Back to Portfolio
          </button>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <span className="portfolio-tag">{client.industry}</span>
            </div>
            {client.websiteUrl && (
              <div>
                <a href={client.websiteUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 20px', fontSize: '0.9rem', borderRadius: 50, borderColor: 'var(--ddc-border)', color: '#fff', textDecoration: 'none', background: 'rgba(255,255,255,0.05)' }}>
                  Visit Website ↗
                </a>
              </div>
            )}
          </div>

          {/* Client Header */}
          <div className="client-hero">
            <div className="client-logo-placeholder">
              {iconMap[client.tag] || '🖥️'} {client.company}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ddc-muted)', textTransform: 'uppercase', marginBottom: 4 }}>Client</div>
                <div style={{ fontWeight: 700, color: '#fff' }}>{client.company}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ddc-muted)', textTransform: 'uppercase', marginBottom: 4 }}>Industry</div>
                <div style={{ fontWeight: 700, color: '#fff' }}>{client.industry}</div>
              </div>
            </div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff', marginBottom: 12 }}>{client.title}</h1>
            <p style={{ color: 'var(--ddc-muted)', lineHeight: 1.7 }}>{client.subtitle}</p>
          </div>

          {/* Main Content */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40 }}>
            <div>
              {/* Overview */}
              <div style={{ marginBottom: 40 }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--ddc-accent)', marginBottom: 16 }}>Overview</h2>
                {client.description.split('\n\n').map((para, i) => (
                  <p key={i} style={{ color: 'var(--ddc-muted)', lineHeight: 1.8, marginBottom: 16, fontSize: '0.95rem' }}>
                    {para.trim()}
                  </p>
                ))}
              </div>

              {/* Features */}
              <div>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--ddc-accent)', marginBottom: 16 }}>Key Features</h2>
                <ul className="features-list">
                  {client.features.map((f, i) => (
                    <li key={i}><span className="check">✓</span>{f}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tech Panel */}
            <div className="tech-panel">
              <h3 style={{ color: '#fff', fontWeight: 700, marginBottom: 20 }}>Technologies</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
                {client.techStack.map(t => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>
              <div style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid var(--ddc-border)', borderRadius: 16, padding: 24 }}>
                <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: 8 }}>Ready to get started?</h4>
                <p style={{ color: 'var(--ddc-muted)', fontSize: '0.88rem', marginBottom: 16 }}>
                  Let's build a custom solution tailored to your business.
                </p>
                <a href="/contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Contact Us</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
