import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Consider non-home pages as "deep routes" that always need solid navbar
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll(); // run on mount
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setMenuOpen(false);

  // On deep routes, always show solid navbar; on home, toggle on scroll
  const showSolid = !isHomePage || scrolled;


  return (
    <nav
      className="ddc-navbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1050,
        transition: 'background 0.3s ease, box-shadow 0.3s ease, padding 0.3s ease',
        background: showSolid ? 'rgba(255,255,255,0.97)' : 'transparent',
        boxShadow: showSolid ? '0 2px 20px rgba(1,85,138,0.12)' : 'none',
        backdropFilter: showSolid ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: showSolid ? 'blur(12px)' : 'none',
        padding: showSolid ? '10px 0' : '18px 0',
      }}
    >
      {/* Top info bar — only shows when NOT solid (home hero) */}
      {!showSolid && (
        <div style={{
          display: 'none', // hidden on mobile, shown on md+
          background: 'rgba(0,0,0,0.35)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          padding: '5px 0',
          fontSize: '0.75rem',
        }}
          className="navbar-infobanner"
        >
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, color: 'rgba(255,255,255,0.65)' }}>
            <a href="tel:+919871712192" style={{ color: 'rgba(255,255,255,0.65)', display: 'flex', alignItems: 'center', gap: 5, textDecoration: 'none' }}>📞 +91 98717 12192</a>
            <a href="mailto:affiguru@gmail.com" style={{ color: 'rgba(255,255,255,0.65)', display: 'flex', alignItems: 'center', gap: 5, textDecoration: 'none' }}>✉️ affiguru@gmail.com</a>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>⏰ Mon – Fri: 9:00 AM – 5:00 PM</span>
          </div>
        </div>
      )}

      {/* Main navbar row */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <NavLink to="/" onClick={close} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img 
            src="/affiguru%20logo.png" 
            alt="Affiguru Logo" 
            style={{ 
              height: '40px',
              width: '40px',
              borderRadius: '50%',
              objectFit: 'cover',
              transition: 'opacity 0.3s ease' 
            }} 
          />
          <span style={{
            fontSize: '1.4rem',
            fontWeight: 800,
            color: showSolid ? '#01558A' : '#fff',
            transition: 'color 0.3s ease',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '-0.5px',
          }}>
            Affiguru
          </span>
        </NavLink>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
          style={{
            display: 'none',
            background: showSolid ? '#f1f5f9' : 'rgba(255,255,255,0.15)',
            border: showSolid ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.3)',
            borderRadius: 8,
            padding: '7px 12px',
            cursor: 'pointer',
            color: showSolid ? '#0B2239' : '#fff',
            fontSize: '1.1rem',
          }}
          className="nav-toggle-btn"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        {/* Nav links */}
        <ul
          className={`ddc-nav-links${menuOpen ? ' open' : ''}`}
          style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', alignItems: 'center', gap: 4 }}
        >
          {[
            { to: '/', label: 'Home', end: true },
            { to: '/services', label: 'Services' },
            { to: '/portfolio', label: 'Portfolio' },
          ].map(link => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                onClick={close}
                style={({ isActive }) => ({
                  display: 'block',
                  padding: '7px 14px',
                  borderRadius: 8,
                  fontSize: '0.9rem',
                  fontWeight: isActive ? 600 : 500,
                  textDecoration: 'none',
                  color: showSolid ? (isActive ? '#01558A' : '#0B2239') : 'rgba(255,255,255,0.9)',
                  background: isActive
                    ? (showSolid ? 'rgba(1,85,138,0.08)' : 'rgba(255,255,255,0.12)')
                    : 'transparent',
                  transition: 'all 0.2s ease',
                })}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          {/* Pricing link */}
          <li>
            <NavLink
              to="/services#pricing"
              onClick={close}
              style={{
                display: 'block',
                padding: '7px 14px',
                borderRadius: 8,
                fontSize: '0.9rem',
                fontWeight: 500,
                textDecoration: 'none',
                color: showSolid ? '#0B2239' : 'rgba(255,255,255,0.9)',
                background: 'transparent',
                transition: 'all 0.2s ease',
              }}
            >
              Pricing
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              onClick={close}
              style={{
                display: 'block',
                padding: '9px 22px',
                borderRadius: 50,
                fontSize: '0.9rem',
                fontWeight: 600,
                textDecoration: 'none',
                background: '#01558A',
                color: '#fff',
                marginLeft: 8,
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 10px rgba(1,85,138,0.25)',
              }}
            >
              Contact Us
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
