import { useNavigate } from 'react-router-dom';
import { services } from '../data/siteData';
import HeroSlider from '../components/HeroSlider';
import PricingSection from '../components/PricingSection';

const whyPoints = [
  {
    icon: '🎯',
    title: 'Client-First Approach',
    desc: 'We start every engagement by listening—understanding your goals, constraints, and definition of success before writing a single line of code.',
  },
  {
    icon: '⚡',
    title: 'Agile & Transparent',
    desc: `Weekly demos, clear timelines, and no surprises. You always know where we are and what's coming next.`,
  },
  {
    icon: '🔒',
    title: 'Secure by Default',
    desc: 'Every project follows security best practices from day one—authentication, authorization, data validation, and encrypted communications.',
  },
  {
    icon: '☁️',
    title: 'Cloud-Ready Architecture',
    desc: 'We build for scale on Azure and AWS. Whether you have 10 users or 10,000, your system will handle the load.',
  },
  {
    icon: '🛠️',
    title: 'Post-Launch Support',
    desc: `We don't disappear after go-live. We support, maintain, and evolve your product as your business grows.`,
  },
  {
    icon: '💬',
    title: 'Direct Communication',
    desc: 'You work directly with our developers—no account managers, no relay chains. Fast answers, fast solutions.',
  },
];

export default function Services() {
  const navigate = useNavigate();

  return (
    <>
      <title>Affiguru - Services</title>

      {/* ── Hero ── */}
      <div className="page-hero">
        <HeroSlider />
        <div className="container page-hero-content">
          <div style={{ maxWidth: 720 }}>
            <span
              style={{
                display: 'inline-block',
                background: 'rgba(82,222,161,0.15)',
                color: '#52DEA1',
                border: '1px solid rgba(82,222,161,0.3)',
                borderRadius: 50,
                padding: '4px 16px',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginBottom: 16,
              }}
            >
              What We Do
            </span>
            <h1
              style={{
                fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
                fontWeight: 800,
                marginBottom: 16,
                lineHeight: 1.2,
              }}
            >
              Full-Stack Development Services
            </h1>
            <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.75)', maxWidth: 600, lineHeight: 1.7, marginBottom: 28 }}>
              From concept to cloud, we build software that works. Every engagement includes clear communication, agile delivery, and post-launch support.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href="/contact"
                className="btn"
                style={{ background: '#52DEA1', color: '#0B2239', borderRadius: 50, padding: '10px 28px', fontWeight: 700, fontSize: '0.95rem', border: 'none' }}
              >
                Book a Free Consultation
              </a>
              <a
                href="/portfolio"
                className="btn"
                style={{ background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.45)', borderRadius: 50, padding: '10px 28px', fontWeight: 600, fontSize: '0.95rem' }}
              >
                View Portfolio
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Service Cards ── */}
      <section style={{ background: '#f8fafc', padding: '72px 0' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <div className="section-tag">Services</div>
            <h2 className="section-title">Our Core Services</h2>
            <p className="section-sub">
              We specialize in four core service areas — all built with the same commitment to quality, security, and long-term maintainability.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28 }}>
            {services.map((s) => (
              <div
                key={s.name}
                onClick={() => navigate(`/services/${s.name}`)}
                style={{
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: 20,
                  padding: 32,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 2px 12px rgba(1,85,138,0.07)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(1,85,138,0.14)';
                  e.currentTarget.style.borderColor = 'rgba(1,85,138,0.25)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 12px rgba(1,85,138,0.07)';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: 56, height: 56,
                    borderRadius: 16,
                    background: 'rgba(1,85,138,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.6rem',
                    marginBottom: 20,
                  }}
                >
                  {s.icon}
                </div>

                {/* Title */}
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0B2239', marginBottom: 10 }}>
                  {s.title}
                </h3>

                {/* Short description */}
                <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.65, marginBottom: 20 }}>
                  {s.tagline}
                </p>

                {/* Feature bullets */}
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', flexGrow: 1 }}>
                  {s.features.slice(0, 4).map((f, i) => (
                    <li
                      key={i}
                      style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8, fontSize: '0.85rem', color: '#64748b' }}
                    >
                      <span style={{ color: '#01558A', fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA link */}
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    color: '#01558A',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    borderTop: '1px solid #f1f5f9',
                    paddingTop: 16,
                    marginTop: 'auto',
                  }}
                >
                  Learn More <span style={{ fontSize: '1rem' }}>→</span>
                </div>
              </div>
            ))}

            {/* AI/ML Card */}
            <div
              style={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: 20,
                padding: 32,
                cursor: 'default',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 12px rgba(1,85,138,0.07)',
                display: 'flex',
                flexDirection: 'column',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(1,85,138,0.14)';
                e.currentTarget.style.borderColor = 'rgba(1,85,138,0.25)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 12px rgba(1,85,138,0.07)';
                e.currentTarget.style.borderColor = '#e2e8f0';
              }}
            >
              <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(1,85,138,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', marginBottom: 20 }}>🤖</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0B2239', marginBottom: 10 }}>AI / ML Solutions</h3>
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.65, marginBottom: 20 }}>Intelligent automation, machine learning models, and AI-powered solutions tailored to your business.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', flexGrow: 1 }}>
                {['Predictive analytics & ML models', 'AI chatbots & virtual assistants', 'Natural language processing', 'Data pipeline & automation'].map((f, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8, fontSize: '0.85rem', color: '#64748b' }}>
                    <span style={{ color: '#01558A', fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#01558A', fontWeight: 700, fontSize: '0.88rem', borderTop: '1px solid #f1f5f9', paddingTop: 16, marginTop: 'auto' }}>
                Learn More <span style={{ fontSize: '1rem' }}>→</span>
              </div>
            </div>

            {/* SEO Card */}
            <div
              style={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: 20,
                padding: 32,
                cursor: 'default',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 12px rgba(1,85,138,0.07)',
                display: 'flex',
                flexDirection: 'column',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(1,85,138,0.14)';
                e.currentTarget.style.borderColor = 'rgba(1,85,138,0.25)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 12px rgba(1,85,138,0.07)';
                e.currentTarget.style.borderColor = '#e2e8f0';
              }}
            >
              <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(1,85,138,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', marginBottom: 20 }}>📈</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0B2239', marginBottom: 10 }}>SEO</h3>
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.65, marginBottom: 20 }}>Data-driven SEO strategies to improve your rankings, visibility, and organic traffic.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', flexGrow: 1 }}>
                {['Technical SEO audits', 'Keyword research & strategy', 'On-page optimization', 'Link building & off-page SEO'].map((f, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8, fontSize: '0.85rem', color: '#64748b' }}>
                    <span style={{ color: '#01558A', fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#01558A', fontWeight: 700, fontSize: '0.88rem', borderTop: '1px solid #f1f5f9', paddingTop: 16, marginTop: 'auto' }}>
                Learn More <span style={{ fontSize: '1rem' }}>→</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Affiguru ── */}
      <section style={{ background: '#fff', padding: '72px 0' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <div className="section-tag">Why Us</div>
            <h2 className="section-title">Why Choose Affiguru?</h2>
            <p className="section-sub">
              We're not a staffing agency or a template shop. We're a product development partner that cares about outcomes.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {whyPoints.map((pt) => (
              <div
                key={pt.title}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: 16,
                  padding: 28,
                  display: 'flex',
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 48, height: 48, flexShrink: 0,
                    borderRadius: 14,
                    background: 'rgba(1,85,138,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.3rem',
                  }}
                >
                  {pt.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0B2239', marginBottom: 6 }}>{pt.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.65, margin: 0 }}>{pt.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PricingSection />

      {/* ── Tech Stack We Use ── */}
      <section style={{ background: '#f8fafc', padding: '56px 0', borderTop: '1px solid #e2e8f0' }}>
        <div className="container text-center">
          <h2 className="section-title" style={{ marginBottom: 8 }}>Technologies We Use</h2>
          <p style={{ color: '#64748b', marginBottom: 36, fontSize: '0.95rem' }}>
            We select the best tools for each project, not the trendiest.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
            {['React', 'Node.js', '.NET Core', 'ASP.NET', 'Blazor', 'React Native', 'Azure', 'SQL Server', 'MySQL', 'MongoDB', 'Stripe', 'SendGrid', 'Firebase', 'WordPress', 'Git'].map(t => (
              <span
                key={t}
                style={{
                  padding: '8px 20px',
                  background: '#fff',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: 50,
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#64748b',
                  transition: 'all 0.2s',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: '#0B2239', padding: '72px 0' }}>
        <div className="container text-center">
          <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: '#fff', marginBottom: 12 }}>
            Not sure where to start?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: 32, maxWidth: 520, margin: '0 auto 32px' }}>
            Book a free 30-minute consultation and we'll map out the right solution for your business — no commitment required.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/contact" className="btn" style={{ background: '#52DEA1', color: '#0B2239', borderRadius: 50, padding: '12px 32px', fontWeight: 700, fontSize: '1rem', border: 'none' }}>
              Book a Free Consult
            </a>
            <a href="/portfolio" className="btn" style={{ background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.35)', borderRadius: 50, padding: '12px 32px', fontWeight: 600, fontSize: '1rem' }}>
              See Our Work
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
