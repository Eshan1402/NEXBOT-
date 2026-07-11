import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Mail, Phone, Globe, AtSign, Share2, MessageSquare, ArrowRight } from 'lucide-react';


gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef();
  const headerRef  = useRef();
  const formRef    = useRef();
  const infoRef    = useRef();
  const [formData, setFormData] = useState({ name: '', company: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 80%' } }
      );
      gsap.fromTo([formRef.current, infoRef.current],
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Animate submit
    gsap.to(e.target.querySelector('button[type="submit"]'), {
      scale: 0.96, duration: 0.1, yoyo: true, repeat: 1,
    });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <section className="section contact-section" id="contact" ref={sectionRef}>
        <div className="container">
          <div ref={headerRef} style={{ opacity: 0, marginBottom: 64, textAlign: 'center' }}>
            <div className="section-tag" style={{ justifyContent: 'center' }}>Get In Touch</div>
            <h2 className="section-title">
              Ready to deploy <span className="gradient-text">intelligence</span>?
            </h2>
            <p className="section-desc" style={{ margin: '0 auto', textAlign: 'center' }}>
              Talk to our team about your automation challenge.
              We deploy globally, support around-the-clock.
            </p>
          </div>

          <div className="contact-grid">
            {/* Form */}
            <div ref={formRef} style={{ opacity: 0 }}>
              {submitted ? (
                <div style={{
                  padding: '60px 40px',
                  border: '1px solid rgba(0,212,255,0.3)',
                  textAlign: 'center',
                  background: 'rgba(0,212,255,0.03)',
                }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>✓</div>
                  <div style={{ color: 'var(--neon-blue)', fontFamily: 'JetBrains Mono', fontSize: '0.8rem', letterSpacing: '0.2em', marginBottom: 12 }}>
                    MESSAGE TRANSMITTED
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                    Our team will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input
                        className="form-input"
                        type="text"
                        placeholder="John Chen"
                        required
                        value={formData.name}
                        onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Company</label>
                      <input
                        className="form-input"
                        type="text"
                        placeholder="Acme Corp"
                        value={formData.company}
                        onChange={e => setFormData(p => ({ ...p, company: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                      className="form-input"
                      type="email"
                      placeholder="john@company.com"
                      required
                      value={formData.email}
                      onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <input
                      className="form-input"
                      type="text"
                      placeholder="NX-BETA Deployment Inquiry"
                      value={formData.subject}
                      onChange={e => setFormData(p => ({ ...p, subject: e.target.value }))}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea
                      className="form-textarea"
                      rows={5}
                      placeholder="Tell us about your automation challenge..."
                      value={formData.message}
                      onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                    />
                  </div>
                  <button type="submit" className="btn-neon btn-neon-filled" style={{ alignSelf: 'flex-start', gap: 10, cursor: 'none' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      Send Message <ArrowRight size={16} />
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Info */}
            <div ref={infoRef} style={{ opacity: 0 }}>
              <div style={{ marginBottom: 16, paddingBottom: 32, borderBottom: '1px solid var(--border-dim)' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 12 }}>
                  NEXBOT Global HQ
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  Operating from our San Francisco headquarters with regional offices in Tokyo, Berlin, and Dubai.
                </p>
              </div>

              {[
                { icon: MapPin, label: 'Headquarters', val: '100 Market St, San Francisco, CA 94105' },
                { icon: Mail,   label: 'Email',        val: 'deploy@nexbot.ai'                        },
                { icon: Phone,  label: 'Hotline',      val: '+1 (888) NEX-BOTS'                       },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="contact-info-item">
                  <div className="contact-info-icon"><Icon size={18} /></div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>
                      {label}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{val}</div>
                  </div>
                </div>
              ))}

              {/* Social links */}
              <div style={{ marginTop: 32 }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 16 }}>
                  Follow NEXBOT
                </div>
                <div className="contact-social">
                  {[
                    { icon: AtSign,       href: '#', label: 'Twitter / X'  },
                    { icon: Share2,       href: '#', label: 'LinkedIn'      },
                    { icon: Globe,        href: '#', label: 'GitHub'        },
                    { icon: MessageSquare,href: '#', label: 'YouTube'       },
                  ].map(({ icon: Icon, href, label }) => (
                    <a key={label} className="social-btn" href={href} aria-label={label}>
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Status indicator */}
              <div style={{
                marginTop: 40,
                padding: '20px 24px',
                border: '1px solid rgba(0,212,255,0.1)',
                background: 'rgba(0,212,255,0.02)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}>
                <div style={{
                  width: 10, height: 10, borderRadius: '50%',
                  background: '#00ff88',
                  boxShadow: '0 0 8px #00ff88',
                  animation: 'pulse-glow 1.5s ease-in-out infinite',
                  flexShrink: 0,
                }} />
                <div>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: '#00ff88', letterSpacing: '0.1em' }}>
                    ALL SYSTEMS OPERATIONAL
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
                    500 robots active · 12ms avg latency
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer container">
        <div className="footer-copy">
          © 2024 NEXBOT SYSTEMS INC. ALL RIGHTS RESERVED.
        </div>
        <div style={{ display: 'flex', gap: 28 }}>
          {['Privacy', 'Terms', 'Security', 'Careers'].map(link => (
            <a key={link} href="#" className="nav-link" style={{ fontSize: '0.75rem' }}>
              {link}
            </a>
          ))}
        </div>
      </footer>
    </>
  );
}
