import { useNavigate } from 'react-router-dom';
import { portfolioClients } from '../data/siteData';
import HeroSlider from '../components/HeroSlider';

const iconMap = {
  'Utilities': '🛡️',
  'Energy': '⚡',
  'FinTech': '💰',
  'Recreation': '🎣',
  'Community': '🏘️',
  'HVAC': '❄️',
};

const gradientMap = {
  'Utilities': 'linear-gradient(135deg, #1a3320, #0f2a1a)',
  'Energy': 'linear-gradient(135deg, #3a2b0a, #2a1f06)',
  'FinTech': 'linear-gradient(135deg, #1a3a52, #0e2a3f)',
  'Recreation': 'linear-gradient(135deg, #0f2a1a, #091a0f)',
  'Community': 'linear-gradient(135deg, #1a1a3a, #0e0e2a)',
  'HVAC': 'linear-gradient(135deg, #0e2a3f, #071822)',
};

export default function Portfolio() {
  const navigate = useNavigate();

  return (
    <>
      <title>Affiguru - Portfolio</title>

      {/* Page Hero */}
      <div className="page-hero">
        <HeroSlider />
        <div className="container page-hero-content">
          <div className="section-tag">Our Work</div>
          <h1 className="section-title">Client Case Studies</h1>
          <p className="section-sub">
            From energy platforms to personal finance apps, we've delivered across industries. Every project tells a story.
          </p>
        </div>
      </div>

      {/* Portfolio Grid */}
      <section className="section">
        <div className="container">
          <div className="portfolio-grid">
            {portfolioClients.map(client => (
              <div
                key={client.name}
                className="portfolio-card"
                onClick={(e) => {
                  if (e.target.closest('a')) return;
                  navigate(`/portfolio/clients/${client.name}`);
                }}
              >
                <div
                  className="portfolio-card-header"
                  style={{
                    background: client.image ? `url('${client.image}') center/cover no-repeat` : (gradientMap[client.tag] || gradientMap['Utilities']),
                    position: 'relative'
                  }}
                >
                  {!client.image && <span className="portfolio-card-icon">{iconMap[client.tag] || '🖥️'}</span>}
                  {client.image && <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />}
                </div>
                <div className="portfolio-card-body">
                  <div className="portfolio-tag">{client.tag || client.industry.split('/')[0].trim()}</div>
                  <h3>{client.company}</h3>
                  <p>{client.subtitle.slice(0, 100)}...</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
                    <div className="view-link" style={{ marginTop: 0 }}>View Case Study →</div>
                    {client.websiteUrl && (
                      <a href={client.websiteUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm" style={{ padding: '6px 14px', fontSize: '0.8rem', textDecoration: 'none' }}>
                        Live Website
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-primary-soft">
        <div className="container">
          <div className="cta-section">
            <h2>Have a project in mind?</h2>
            <p>Tell us about your goals and we'll put together a custom roadmap — no commitment required.</p>
            <div className="cta-buttons">
              <a href="/contact" className="btn btn-primary">Start a Conversation</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
