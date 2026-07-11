import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const clients = [
  'TESLA INDUSTRIES', 'BOEING AERO', 'SIEMENS AG', 'AMAZON LOGISTICS',
  'NASA JPL', 'SAMSUNG', 'MICROSOFT', 'SHELL ENERGY',
  'TOYOTA', 'LOCKHEED', 'PFIZER', 'ABB GROUP',
];

const quotes = [
  {
    text: "NEXBOT's NX-ALPHA line reduced our assembly cycle time by 62%. The precision and reliability is unlike anything we've deployed before. It simply doesn't make mistakes.",
    name: 'Dr. Amir Rashid',
    role: 'Chief Operations Officer, Titan Manufacturing',
    initials: 'AR',
  },
  {
    text: 'The NX-BETA bipedal units are operating in environments our human teams couldn\'t safely enter. The AI decision-making is genuinely impressive — context-aware and adaptive in real time.',
    name: 'Sarah Chen',
    role: 'VP of Automation, Pacific Logistics Group',
    initials: 'SC',
  },
  {
    text: 'We deployed 40 NX-GAMMA drones for infrastructure inspection across 3 continents. Zero failures in 14 months. NEXBOT support is exceptional — they treat every client like a partner.',
    name: 'Marcus Weber',
    role: 'Director of Engineering, EuroGrid Systems',
    initials: 'MW',
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef();
  const headerRef  = useRef();
  const quoteRefs  = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 80%' },
        }
      );
      gsap.fromTo(
        quoteRefs.current.filter(Boolean),
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Duplicate logos for infinite loop
  const allLogos = [...clients, ...clients];

  return (
    <section className="section testimonials-section" id="testimonials" ref={sectionRef}>
      <div className="container">
        <div ref={headerRef} style={{ opacity: 0, marginBottom: 56 }}>
          <div className="section-tag">Trusted By</div>
          <h2 className="section-title">
            The world's most advanced <span className="gradient-text">operations</span>
          </h2>
        </div>
      </div>

      {/* Marquee client logos */}
      <div className="marquee-wrapper" style={{ marginBottom: 72, padding: '16px 0' }}>
        <div className="marquee-track">
          {allLogos.map((name, i) => (
            <div key={i} className="client-logo">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="var(--neon-blue)">
                <rect width="8" height="8" />
              </svg>
              {name}
            </div>
          ))}
        </div>
      </div>

      {/* Quote cards */}
      <div className="container">
        <div className="quotes-wrapper">
          {quotes.map((q, i) => (
            <div
              key={i}
              className="quote-card glass glow-border"
              ref={el => (quoteRefs.current[i] = el)}
              style={{ opacity: 0 }}
            >
              {/* Quote mark */}
              <div style={{
                position: 'absolute', top: 16, left: 24,
                fontSize: '3.5rem', lineHeight: 1,
                color: 'var(--neon-blue)', opacity: 0.15,
                fontFamily: 'Georgia, serif', pointerEvents: 'none',
              }}>"</div>

              {/* Stars */}
              <div style={{ display: 'flex', gap: 3, marginBottom: 20 }}>
                {[...Array(5)].map((_, j) => (
                  <span key={j} style={{ color: 'var(--neon-blue)', fontSize: '0.75rem' }}>★</span>
                ))}
              </div>

              <p className="quote-text">{q.text}</p>

              <div className="quote-author">
                <div className="quote-avatar">{q.initials}</div>
                <div>
                  <div className="quote-name">{q.name}</div>
                  <div className="quote-role">{q.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
