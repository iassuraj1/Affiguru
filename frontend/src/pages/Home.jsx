import { useNavigate } from 'react-router-dom';
import { services, portfolioClients, processSteps, stats } from '../data/siteData';
import HeroSlider from '../components/HeroSlider';
import PricingSection from '../components/PricingSection';

// ── Case studies shown on home ──
const caseStudies = [
  {
    name: 'sookoon',
    tag: 'Corporate',
    title: 'Sookoon Resources',
    txt: 'Sustainable resource management platform with custom logistics workflows and admin oversight.',
    icon: '🌱',
    gradient: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
    image: '/sookoon_img.png',
    liveUrl: 'https://sookoonresources.com/'
  },
  {
    name: 'neatpallet',
    tag: 'Logistics',
    title: 'Neat Pallet',
    txt: 'Scalable logistics and pallet inventory management system built with speed and reliability in mind.',
    icon: '📦',
    gradient: 'linear-gradient(135deg, #11998e, #38ef7d)',
    image: '/neatpallet_img.png',
    liveUrl: 'https://neatpallet.com/'
  },
  {
    name: 'clonewatchshop',
    tag: 'E-com',
    title: 'Clonewatchshop',
    txt: 'Premium watch gallery with custom WooCommerce workflows and high-res optimized catalogs.',
    icon: '⌚',
    gradient: 'linear-gradient(135deg, #2c3e50, #000000)',
    image: '/clone_watch_img.png',
    liveUrl: 'https://test.surajbhagat.info/'
  },
  {
    name: 'ejar-motors',
    tag: 'Automotive',
    title: 'Ejar Motors',
    txt: 'React-powered vehicle marketplace with advanced filtering and real-time listing updates.',
    icon: '🚗',
    gradient: 'linear-gradient(135deg, #c0392b, #2c3e50)',
    image: '/ejar_motor.png',
    liveUrl: 'https://vehicle-ruby.vercel.app/'
  },
  {
    name: 'peptideboost',
    tag: 'Health',
    title: 'PeptideBoost',
    txt: 'Specialized supplement store focused on speed, education, and seamless UX.',
    icon: '🧪',
    gradient: 'linear-gradient(135deg, #27ae60, #2c3e50)',
    image: '/pepptide_img.png',
    liveUrl: 'https://peptideboost.surajbhagat.info/'
  },
  {
    name: 'anantainstitute',
    tag: 'Education',
    title: 'Ananta Institute',
    txt: 'Modern educational platform focusing on student engagement and seamless access to resources.',
    icon: '🎓',
    gradient: 'linear-gradient(135deg, #8e44ad, #2c3e50)',
    image: '/ananta_insitute.png',
    liveUrl: 'https://anantainstitute.in/'
  },
  {
    name: 'atlasopen',
    tag: 'Community',
    title: 'Atlasopen',
    txt: 'Customized premium theme integration with advanced color combinations and typography.',
    icon: '🌐',
    image: '/altasopen.png',
    gradient: 'linear-gradient(135deg, #2c3e50, #2980b9)',
    liveUrl: 'https://atlasopen.com/'
  },
  {
    name: 'pearldatafirm',
    tag: 'IT',
    title: 'Pearl Data Firm',
    txt: 'Premium professional platform for Big Data analytics and complex software engineering services.',
    icon: '💾',
    image: '/pearldatafirm.png',
    gradient: 'linear-gradient(135deg, #34495e, #16a085)',
    liveUrl: 'https://pearldatafirm.com/'
  },
  {
    name: 'optimallogics',
    tag: 'Tech',
    title: 'Optimal Logics',
    txt: 'Simple and sober modern UI delivering elegant design within professional web landscapes.',
    icon: '🚀',
    image: '/optimal_logics.png',
    gradient: 'linear-gradient(135deg, #1abc9c, #2c3e50)',
    liveUrl: 'https://optimallogics.com/'
  },
  {
    name: 'food-ordering',
    tag: 'Mobile App',
    title: 'Food Ordering App',
    txt: 'Mobile application complete with fast delivery tracking built cleanly and scalably in 6 weeks.',
    icon: '🍔',
    image: '/food_ordering.png',
    gradient: 'linear-gradient(135deg, #d35400, #c0392b)',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.poncho'
  },
  {
    name: 'goxip',
    tag: 'Mobile App',
    title: 'Goxip App',
    txt: 'Extensive e-commerce integration for mobile shopping with rapid tracking workflows.',
    icon: '🛍️',
    image: '/goxip_app.png',
    gradient: 'linear-gradient(135deg, #8e44ad, #2980b9)',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.goxip.app&hl=en_IN'
  },
  {
    name: 'fresh-menu',
    tag: 'Mobile App',
    title: 'Fresh Menu App',
    txt: 'Intuitive order flows and guest capabilities for enhanced digital food delivery.',
    icon: '🥗',
    image: '/fresh_menu.png',
    gradient: 'linear-gradient(135deg, #27ae60, #2ecc71)',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.freshmenu'
  },
  {
    name: 'news-app',
    tag: 'Mobile App',
    title: 'News App',
    txt: 'Streamlined news content pipeline offering an incredible and accessible reading experience.',
    icon: '📰',
    image: '/news_app.png',
    gradient: 'linear-gradient(135deg, #34495e, #2c3e50)',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.innologica.inoreader&hl=en'
  },
  {
    name: 'quotes-app',
    tag: 'Mobile App',
    title: 'Quotes App',
    txt: 'Clean, high-performance application for discovering and sharing life quotes and sayings.',
    icon: '💬',
    image: '/quotes_app.png',
    gradient: 'linear-gradient(135deg, #9b59b6, #8e44ad)',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.gvapps.lifequotessayings&hl=en'
  },
];

// ── Home Page ──
export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <title>Affiguru — Custom Software, Web & Mobile Development</title>
      <meta name="description" content="Enterprise-grade design and development for startups and SMBs. Websites, platforms, integrations, and mobile apps built with speed, security, and polish." />

      {/* ── Hero with Slider ── */}
      <section className="hero-section">
        <HeroSlider />

        <div className="hero-content">
          <div className="container">
            {/* Left: copy */}
            <div className="hero-left">
              <div className="hero-badge">
                <span>⚡</span> Enterprise-Grade Solutions
              </div>
              <h1 className="hero-title">
                Big Tech Solutions on a<br />
                <span className="accent">Small Business Budget</span>
              </h1>
              <p className="hero-sub">
                We design, develop, and deploy enterprise‑grade web, mobile, and platform software—with clear timelines, transparent pricing, and zero fluff.
              </p>
              <div className="hero-btns">
                <a href="https://calendly.com/affiguru" className="btn btn-mint btn-lg">Schedule a Call</a>
                <a href="https://affiguru.com/portfolio" className="btn btn-outline btn-lg">See Our Work</a>
              </div>
              <div className="hero-pills">
                <div className="hero-pill"><span>✓</span> Secure by default</div>
                <div className="hero-pill"><span>⚙️</span> Admin portals included</div>
                <div className="hero-pill"><span>🚀</span> MVPs in weeks</div>
              </div>
            </div>


          </div>

        </div>
      </section>

      {/* ── Tech Logo Strip ── */}
      <div className="tech-strip">
        <div className="container">
          <span className="tech-strip-label">Trusted stacks</span>
          <div className="tech-strip-items">
            {['React', '.NET', 'Azure', 'SQL Server', 'Stripe', 'SendGrid', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'Docker', 'GitHub', 'Firebase', 'GraphQL', 'AWS', 'Tailwind CSS'].map(t => (
              <span key={t} className="tech-item">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── What We Build ── */}
      <section className="section section-white">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <div className="section-tag">Services</div>
            <h2 className="section-title">What We Build</h2>
            <p className="section-sub">Custom software, websites, mobile apps, AI/ML solutions, SEO, and integrations—built for speed, scale, and maintainability.</p>
          </div>
          <div className="cards-grid cards-grid-4">
            {services.map(s => (
              <div key={s.name} className="service-card" onClick={() => navigate(`/services/${s.name}`)}>
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.tagline}</p>
                <div className="explore-link">Explore →</div>
              </div>
            ))}
            {/* AI/ML Card */}
            <div className="service-card">
              <div className="service-icon">🤖</div>
              <h3>AI / ML Solutions</h3>
              <p>Intelligent automation, machine learning models, and AI-powered solutions tailored to your business.</p>
              <div className="explore-link">Explore →</div>
            </div>
            {/* SEO Card */}
            <div className="service-card">
              <div className="service-icon">📈</div>
              <h3>SEO</h3>
              <p>Data-driven SEO strategies to improve your rankings, visibility, and organic traffic.</p>
              <div className="explore-link">Explore →</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="section section-light">
        <div className="container">
          <div className="stats-grid">
            {stats.map(s => (
              <div key={s.k} className="stat-card">
                <div className="stat-value">{s.v}</div>
                <div className="stat-label">{s.k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Case Studies ── */}
      <section className="section section-white">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="section-tag">Portfolio</div>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Selected Case Studies</h2>
            </div>
            <a href="/portfolio" className="btn btn-outline-primary btn-sm">View All →</a>
          </div>
          <div className="cards-grid cards-grid-2">
            {caseStudies.map(c => (
              <div key={c.name} className="portfolio-card" onClick={(e) => {
                if (e.target.closest('a')) return;
                navigate(`/portfolio/clients/${c.name}`);
              }}>
                <div className="portfolio-card-header" style={{
                  background: c.image ? `url('${c.image}') center/cover no-repeat` : c.gradient,
                  position: 'relative'
                }}>
                  {!c.image && <span className="portfolio-card-icon">{c.icon}</span>}
                  {c.image && <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />}
                </div>
                <div className="portfolio-card-body">
                  <div className="portfolio-tag">{c.tag}</div>
                  <h3>{c.title}</h3>
                  <p>{c.txt}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
                    <div className="view-link" style={{ marginTop: 0 }}>View Case Study →</div>
                    {c.liveUrl && (
                      <a href={c.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm" style={{ padding: '6px 14px', fontSize: '0.8rem', textDecoration: 'none' }}>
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

      {/* ── Pricing Section ── */}
      <PricingSection />

      {/* ── 6-Step Framework ── */}
      <section className="section section-primary-soft">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <div className="section-tag">Process</div>
            <h2 className="section-title">Our 6‑Step Success Framework</h2>
            <p className="section-sub">A proven path from idea to real results.</p>
          </div>
          <div className="process-grid">
            {processSteps.map((step, i) => (
              <div key={step.title} className="process-card">
                <div style={{ marginBottom: 12 }}>
                  <span className="process-badge">{i + 1}</span>
                  <h4>{step.emoji} {step.title}</h4>
                </div>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonial + CTA ── */}
      <section className="section section-white">
        <div className="container1">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32, alignItems: 'stretch' }}>
            <div className="testimonial-card">
              <p className="testimonial-quote">
                "Affiguru developed exactly what we needed, on time. Clean code, clean UI, zero drama."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">OD</div>
                <div>
                  <div className="testimonial-name">Operations Director</div>
                  <div className="testimonial-role">Texas utility partner</div>
                </div>
              </div>
            </div>
            <div className="cta-section navy">
              <h2>Ready to get started?</h2>
              <p>Free consultation, no strings attached. Let's build something great together.</p>
              <div className="cta-buttons">
                <a href="/contact" className="btn btn-mint">Book a Free Consult</a>
                <a href="/services" className="btn btn-outline">Explore Services</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
