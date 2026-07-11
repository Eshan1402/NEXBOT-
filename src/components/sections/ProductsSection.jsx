import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bot, Cpu, Zap, Eye, Radio, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 'alpha',
    model: 'NX-ALPHA',
    name: 'Industrial Arm',
    icon: Bot,
    desc: 'Six-axis collaborative robotic arm with 500kg payload capacity. Designed for heavy manufacturing, welding, and precision assembly lines.',
    specs: ['500kg Payload', '±0.01mm Precision', '6-DOF', 'IP67 Rated'],
    accent: 'var(--neon-blue)',
  },
  {
    id: 'beta',
    model: 'NX-BETA',
    name: 'Bipedal Worker',
    icon: Cpu,
    desc: 'Fully autonomous humanoid robot capable of navigating complex environments, handling diverse tasks, and working safely alongside humans.',
    specs: ['5hr Battery', '25kg Lift', 'AI Vision', 'Self-Balancing'],
    accent: 'var(--neon-purple)',
  },
  {
    id: 'gamma',
    model: 'NX-GAMMA',
    name: 'Aerial Scout',
    icon: Radio,
    desc: 'Long-range autonomous drone with onboard edge AI. Ideal for infrastructure inspection, logistics, and large-scale surveying operations.',
    specs: ['90min Flight', '4K LiDAR', '12km Range', 'RTK GPS'],
    accent: 'var(--neon-cyan)',
  },
  {
    id: 'delta',
    model: 'NX-DELTA',
    name: 'Vision System',
    icon: Eye,
    desc: 'Multi-spectral computer vision array processing 240fps streams with sub-10ms object detection for real-time quality control.',
    specs: ['240fps', '10ms Latency', 'Thermal+RGB', '99.99% Accuracy'],
    accent: 'var(--neon-blue)',
  },
  {
    id: 'sigma',
    model: 'NX-SIGMA',
    name: 'Power Core',
    icon: Zap,
    desc: 'Next-gen solid-state battery and power management system providing 48-hour continuous operation with fast-charge capability.',
    specs: ['48hr Runtime', '15min Charge', 'Solid-State', '400Wh/kg'],
    accent: 'var(--neon-purple)',
  },
  {
    id: 'omega',
    model: 'NX-OMEGA',
    name: 'Security Guardian',
    icon: Shield,
    desc: 'Autonomous patrol robot with 360° sensor fusion, thermal imaging, and threat assessment AI for perimeter security.',
    specs: ['360° Sensors', 'Thermal', 'Autonomous', 'Armored Body'],
    accent: 'var(--neon-cyan)',
  },
];

export default function ProductsSection() {
  const sectionRef = useRef();
  const headerRef  = useRef();
  const cardsRef   = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 80%' },
        }
      );

      // Cards stagger
      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section" id="products" ref={sectionRef}>
      <div className="container">
        <div ref={headerRef} style={{ opacity: 0 }}>
          <div className="section-tag">Product Line</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <h2 className="section-title">
              The NEXBOT <span className="gradient-text">Fleet</span>
            </h2>
            <p className="section-desc" style={{ maxWidth: 400, marginBottom: 0, fontSize: '0.95rem' }}>
              Six purpose-built robotic systems engineered for specific real-world deployment scenarios.
            </p>
          </div>
        </div>

        {/* Products grid */}
        <div className="products-grid">
          {products.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.id}
                className="product-card glass glow-border"
                ref={el => (cardsRef.current[i] = el)}
                style={{ opacity: 0 }}
              >
                <div className="product-icon" style={{ '--card-accent': p.accent }}>
                  <Icon size={22} style={{ color: p.accent }} />
                </div>
                <div className="product-model" style={{ color: p.accent }}>{p.model}</div>
                <h3 className="product-name">{p.name}</h3>
                <p className="product-desc">{p.desc}</p>
                <div className="product-specs">
                  {p.specs.map(s => (
                    <span key={s} className="spec-tag">{s}</span>
                  ))}
                </div>
                {/* Bottom accent line */}
                <div style={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  height: '2px',
                  background: `linear-gradient(90deg, transparent, ${p.accent}, transparent)`,
                  opacity: 0,
                  transition: 'opacity 0.4s',
                }} className="product-line" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
