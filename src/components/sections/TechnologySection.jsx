import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Zap, Clock, Activity, Wifi, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Cpu,      value: 500,  suffix: '',    unit: 'TFLOPS',   label: 'AI Processing Power',   desc: 'Onboard neural processing for real-time decision making' },
  { icon: Zap,      value: 12,   suffix: '',    unit: 'ms',       label: 'Response Latency',       desc: 'From sensor input to actuator response' },
  { icon: Clock,    value: 48,   suffix: '',    unit: 'hr',       label: 'Continuous Operation',   desc: 'Field operation on a single charge cycle' },
  { icon: Activity, value: 99.97,suffix: '',    unit: '%',        label: 'System Uptime',          desc: 'Guaranteed SLA across all deployments', decimals: 2 },
  { icon: Wifi,     value: 12,   suffix: '',    unit: 'km',       label: 'Communication Range',    desc: 'Mesh network connectivity radius' },
  { icon: Shield,   value: 256,  suffix: '-bit', unit: '',        label: 'AES Encryption',         desc: 'Military-grade data security at all layers' },
];

export default function TechnologySection() {
  const sectionRef = useRef();
  const numberRefs = useRef([]);
  const headerRef  = useRef();
  const cardRefs   = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 80%' },
        }
      );

      // Cards entrance
      gsap.fromTo(
        cardRefs.current.filter(Boolean),
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
        }
      );

      // Counter animations
      numberRefs.current.forEach((el, i) => {
        if (!el) return;
        const { value, decimals = 0 } = stats[i];
        const obj = { val: 0 };
        gsap.to(obj, {
          val: value,
          duration: 2.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate() {
            el.textContent = decimals
              ? obj.val.toFixed(decimals)
              : Math.floor(obj.val).toString();
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section tech-section" id="technology" ref={sectionRef}>
      <div className="container">
        <div ref={headerRef} style={{ opacity: 0, textAlign: 'center', marginBottom: 64 }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>Core Technology</div>
          <h2 className="section-title">
            Numbers that <span className="gradient-text">speak</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto', textAlign: 'center' }}>
            Engineering benchmarks that set the industry standard — measured, validated, deployed.
          </p>
        </div>

        {/* Stat cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px',
          background: 'rgba(255,255,255,0.05)',
        }}>
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                ref={el => (cardRefs.current[i] = el)}
                className="tech-stat"
                style={{ opacity: 0, background: 'var(--bg-primary)' }}
              >
                <div className="tech-stat-icon">
                  <Icon size={24} color="var(--neon-blue)" />
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 4, marginBottom: 8 }}>
                  <div className="tech-stat-number" ref={el => (numberRefs.current[i] = el)}>
                    0
                  </div>
                  <span style={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #fff 0%, var(--neon-blue) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                    {s.suffix}{s.unit}
                  </span>
                </div>
                <div className="tech-stat-label">{s.label}</div>
                <p style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  marginTop: 8,
                  lineHeight: 1.5,
                }}>
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Circuit board decoration */}
        <div style={{
          marginTop: 80,
          padding: '32px',
          border: '1px solid var(--border-dim)',
          position: 'relative',
          overflow: 'hidden',
          background: 'rgba(255,255,255,0.01)',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 32,
            alignItems: 'center',
          }}>
            <div>
              <div className="section-tag">Architecture</div>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 16 }}>
                The NX Neural Stack
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 24, fontSize: '0.95rem' }}>
                Our proprietary 7-layer neural processing architecture combines transformer-based perception,
                reinforcement-learned motion planning, and real-time sensor fusion into a unified inference pipeline.
              </p>
              {[
                'Layer 1-2: Sensor Fusion & Preprocessing',
                'Layer 3-4: World Model & Scene Understanding',
                'Layer 5-6: Motion Planning & Constraint Solving',
                'Layer 7: Actuator Control & Safety Monitor',
              ].map((layer, i) => (
                <div key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 0',
                  borderBottom: '1px solid var(--border-dim)',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.72rem',
                  color: 'rgba(255,255,255,0.5)',
                }}>
                  <span style={{
                    width: 6, height: 6, borderRadius: '50%',
                    background: 'var(--neon-blue)',
                    boxShadow: '0 0 6px var(--neon-blue)',
                    flexShrink: 0,
                  }} />
                  {layer}
                </div>
              ))}
            </div>

            {/* Animated "chip" diagram */}
            <div style={{ position: 'relative', height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {/* Central chip */}
              <div style={{
                width: 100, height: 100,
                border: '2px solid var(--neon-blue)',
                boxShadow: '0 0 30px rgba(0,212,255,0.3), inset 0 0 20px rgba(0,212,255,0.05)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column', gap: 4,
                animation: 'pulse-glow 2s ease-in-out infinite',
                position: 'relative', zIndex: 2,
              }}>
                <Cpu size={28} color="var(--neon-blue)" />
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.55rem', color: 'var(--neon-blue)', letterSpacing: '0.1em' }}>
                  NX-CORE
                </div>
              </div>

              {/* Orbiting elements */}
              {[
                { label: 'AI',   angle: 0,   color: 'var(--neon-blue)'   },
                { label: 'ML',   angle: 60,  color: 'var(--neon-purple)' },
                { label: 'RT',   angle: 120, color: 'var(--neon-cyan)'   },
                { label: 'IO',   angle: 180, color: 'var(--neon-blue)'   },
                { label: 'NET',  angle: 240, color: 'var(--neon-purple)' },
                { label: 'SEC',  angle: 300, color: 'var(--neon-cyan)'   },
              ].map(({ label, angle, color }) => {
                const rad = (angle * Math.PI) / 180;
                const r = 110;
                const x = Math.cos(rad) * r;
                const y = Math.sin(rad) * r;
                return (
                  <div key={label} style={{
                    position: 'absolute',
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: 'translate(-50%, -50%)',
                    width: 44, height: 44,
                    border: `1px solid ${color}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'JetBrains Mono', fontSize: '0.6rem',
                    color, letterSpacing: '0.05em',
                    boxShadow: `0 0 10px ${color}44`,
                    animation: `pulse-glow ${2 + angle * 0.005}s ease-in-out infinite`,
                  }}>
                    {label}
                  </div>
                );
              })}

              {/* Connecting lines via SVG */}
              <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.25 }}>
                {[0, 60, 120, 180, 240, 300].map(angle => {
                  const rad = (angle * Math.PI) / 180;
                  const r = 110;
                  const cx = '50%', cy = '50%';
                  return (
                    <line
                      key={angle}
                      x1="50%" y1="50%"
                      x2={`calc(50% + ${Math.cos(rad) * r}px)`}
                      y2={`calc(50% + ${Math.sin(rad) * r}px)`}
                      stroke="var(--neon-blue)"
                      strokeWidth="0.5"
                      strokeDasharray="4 4"
                    />
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
