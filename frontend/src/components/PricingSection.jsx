import { useRef, useEffect, useState } from 'react';
import { pricingPlans } from '../data/siteData';

export default function PricingSection() {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-slide effect
  useEffect(() => {
    if (isHovered || isDragging) return;

    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        const maxScroll = scrollWidth - clientWidth;
        
        // If at the end, jump back to start, otherwise scroll one card width
        if (scrollLeft >= maxScroll - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: 330, behavior: 'smooth' }); // Width of card + gap
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isHovered, isDragging]);

  // Drag handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed multiplier
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="pricing-section" id="pricing">
      <div className="container">
        <div className="text-center" style={{ marginBottom: 0 }}>
          <div className="section-tag">Pricing</div>
          <h2 className="section-title">Application Pricing</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            No hidden fees, no surprises. Every plan includes clean code, admin dashboard, and post-launch support.
          </p>
        </div>

        <div 
          className="pricing-scroll-container"
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseOver={() => setIsHovered(true)}
          onMouseOut={() => setIsHovered(false)}
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
          <div className="pricing-grid">
            {pricingPlans.map((plan) => (
              <div 
                key={plan.name} 
                className={`pricing-card${plan.popular ? ' popular' : ''}`}
              >
                {plan.popular && <div className="pricing-badge">⭐ Most Popular</div>}
                <div className="pricing-tier-name">{plan.name}</div>
                <div className="pricing-price">
                  {!plan.isCustom && <span className="currency">$</span>}
                  <span className={plan.isCustom ? 'custom-price' : 'amount'}>{plan.price}</span>
                  {plan.period && <span className="period">{plan.period}</span>}
                </div>
                <p className="pricing-desc">{plan.desc}</p>
                <hr className="pricing-divider" />
                <ul className="pricing-feature-list">
                  {plan.features.map((f) => (
                    <li key={f}><span className="check">✓</span>{f}</li>
                  ))}
                </ul>
                <a href="/contact" className="pricing-cta">
                  {plan.isCustom ? 'Contact Us' : 'Get Started'}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
