import { useParams, useNavigate } from 'react-router-dom';
import { services } from '../data/siteData';
import { useEffect } from 'react';

export default function ServiceDetail() {
  const { name } = useParams();
  const navigate = useNavigate();
  const service = services.find(s => s.name === name);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [name]);

  if (!service) {
    return (
      <div className="vw-100 bg-light" style={{ minHeight: '100vh', paddingTop: '120px' }}>
        <div className="container text-center">
          <h2 className="text-dark fw-bold">Service not found.</h2>
          <button 
            className="btn btn-primary rounded-pill mt-4 px-4" 
            onClick={() => navigate('/services')}
          >
            Back to Services
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <title>Affiguru - {service.title}</title>
      <div className="vw-100 bg-light" style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px' }}>
        <div className="container">
          {/* Top Bar: Back Button & Category */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <button 
              className="back-btn" 
              onClick={() => navigate('/services')}
              style={{ padding: 0, background: 'none', border: 'none', color: '#01558A', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" height="16px"><path fill="#01558A" d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.2 288 416 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-306.7 0L214.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"/></svg>
              <span>Back</span>
            </button>
            <span className="badge rounded-pill px-3 py-2" style={{ background: 'rgba(5,141,241,0.1)', color: '#058DF1', border: '1px solid rgba(5,141,241,0.2)', fontSize: '0.75rem', fontWeight: 700 }}>
              SERVICE
            </span>
          </div>

          {/* Header */}
          <div className="mb-5">
            <h1 className="display-6 fw-bold text-dark mb-3">{service.title}</h1>
            <p className="fs-5 text-muted" style={{ maxWidth: '800px', lineHeight: 1.6 }}>
              {service.tagline}
            </p>
          </div>

          {/* Icon Header Card */}
          <div 
            className="w-100 bg-white rounded-4 d-flex align-items-center justify-content-center shadow-sm mb-5" 
            style={{ height: '240px', border: '1px solid #e2e8f0' }}
          >
            <div style={{ fontSize: '5rem' }}>{service.icon}</div>
          </div>

          {/* Content Grid */}
          <div className="row g-5">
            {/* Left Column: Description & Features */}
            <div className="col-lg-7">
              <div className="mb-5">
                <h3 className="fw-semibold mb-3 text-primary" style={{ fontSize: '1.4rem' }}>Overview</h3>
                {service.description.split('\n\n').map((para, i) => (
                  <p key={i} className="text-muted mb-3" style={{ lineHeight: 1.7 }}>
                    {para}
                  </p>
                ))}
              </div>

              <div className="mb-5">
                <h3 className="fw-semibold mb-3 text-primary" style={{ fontSize: '1.4rem' }}>Key Features</h3>
                <ul className="list-unstyled">
                  {service.features.map((feature, i) => (
                    <li key={i} className="d-flex align-items-start gap-3 mb-3 text-muted" style={{ lineHeight: 1.6 }}>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" height="18px" style={{ marginTop: '3px', flexShrink: 0 }}><path fill="#52DEA1" d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/></svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Tech Sidebar */}
            <div className="col-lg-5">
              <div 
                className="bg-dark rounded-4 p-4 p-md-5 text-white shadow-sm sticky-top" 
                style={{ top: '100px', background: '#0B2239', zIndex: 10 }}
              >
                <div className="mb-5">
                  <h3 className="fw-semibold mb-4 text-white" style={{ fontSize: '1.3rem' }}>Technologies</h3>
                  <div className="d-flex flex-wrap gap-2">
                    {service.techStack.map((tech, i) => (
                      <div 
                        key={i} 
                        className="px-3 py-2 rounded-pill bg-white bg-opacity-10 border border-white border-opacity-10 d-flex align-items-center gap-2"
                        style={{ fontSize: '0.85rem', fontWeight: 500 }}
                      >
                        <span>{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-4 p-4 text-dark text-start shadow-sm mt-auto">
                  <h4 className="fw-bold mb-2">Ready to get started?</h4>
                  <p className="text-muted small mb-4">
                    Let's build a custom solution tailored to your business needs.
                  </p>
                  <button 
                    className="btn btn-primary w-100 rounded-pill py-2 fw-semibold" 
                    onClick={() => navigate('/contact')}
                  >
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
