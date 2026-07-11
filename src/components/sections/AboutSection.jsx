import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * AboutSection — Mission statement with animated word-by-word reveal.
 * Includes stat counters.
 */
export default function AboutSection() {
  const sectionRef = useRef();
  const wordsRef   = useRef([]);
  const statsRef   = useRef([]);
  const imageRef   = useRef();

  const mission =
    'We build intelligent robotic systems that work alongside humans — not instead of them. Precision engineering meets machine learning to create autonomous workers that never sleep, never tire, never make the same mistake twice.';

  const words = mission.split(' ');

  const stats = [
    { val: 500, suffix: '+', label: 'Robots Deployed' },
    { val: 40,  suffix: '+', label: 'Countries Active' },
    { val: 99,  suffix: '.9%', label: 'Uptime SLA'    },
    { val: 12,  suffix: 'ms', label: 'Response Time'  },
    { val: 48,  suffix: 'hr', label: 'Battery Life'   },
    { val: 24,  suffix: '/7', label: 'Support'         },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Word-by-word reveal
      gsap.fromTo(
        wordsRef.current,
        { opacity: 0.12, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          stagger: 0.04,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'center 40%',
            scrub: 1,
          },
        }
      );

      // Stat counters
      statsRef.current.forEach((el, i) => {
        if (!el) return;
        const target = stats[i].val;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
          onUpdate() {
            el.textContent = Math.floor(obj.val) + stats[i].suffix;
          },
        });
      });

      // Side image parallax
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section about-section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">

          {/* Left: Mission text */}
          <div>
            <div className="section-tag">About NEXBOT</div>
            <h2 className="section-title">
              Built for a world that <span className="gradient-text">never stops.</span>
            </h2>

            <p className="about-mission-text" style={{ marginTop: 24 }}>
              {words.map((word, i) => (
                <span
                  key={i}
                  ref={el => (wordsRef.current[i] = el)}
                  style={{ display: 'inline-block', marginRight: '0.35em', opacity: 0.12 }}
                >
                  {word}
                </span>
              ))}
            </p>

            {/* Stats grid */}
            <div className="about-stats" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: 48 }}>
              {stats.map((s, i) => (
                <div key={s.label} className="stat-card glass glow-border">
                  <div
                    className="stat-number"
                    ref={el => (statsRef.current[i] = el)}
                  >
                    0{s.suffix}
                  </div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual panel */}
          <div ref={imageRef} style={{ opacity: 0, position: 'relative' }}>
            <div style={{
              border: '1px solid rgba(0,212,255,0.15)',
              padding: '40px 36px',
              background: 'rgba(255,255,255,0.02)',
              backdropFilter: 'blur(8px)',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Corner accents */}
              {['top-left','top-right','bottom-left','bottom-right'].map(pos => {
                const style = {
                  position: 'absolute',
                  width: 20,
                  height: 20,
                  borderColor: 'var(--neon-blue)',
                  borderStyle: 'solid',
                  ...(pos.includes('top')    ? { top: -1 }    : { bottom: -1 }),
                  ...(pos.includes('left')   ? { left: -1, borderRightWidth: 0, borderBottomWidth: pos.includes('top') ? 0 : undefined, borderTopWidth: pos.includes('bottom') ? 0 : undefined }
                                              : { right: -1, borderLeftWidth: 0,  borderBottomWidth: pos.includes('top') ? 0 : undefined, borderTopWidth: pos.includes('bottom') ? 0 : undefined }),
                  borderWidth: 2,
                };
                return <div key={pos} style={style} />;
              })}

              {/* Manifesto lines */}
              {[
                '// NEXBOT MANIFESTO v2.4',
                '',
                'MISSION: Replace repetition.',
                'VISION:  Amplify humanity.',
                'METHOD:  ML + precision hardware.',
                '',
                '> 500 robots. 40 countries.',
                '> Zero downtime in 18 months.',
                '> 12ms average response latency.',
                '',
                'STATUS: OPERATIONAL ■',
              ].map((line, i) => (
                <div key={i} style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.78rem',
                  color: line.startsWith('//') ? 'var(--neon-blue)'
                       : line.startsWith('>') ? 'rgba(255,255,255,0.7)'
                       : line === '' ? 'transparent'
                       : 'rgba(255,255,255,0.45)',
                  lineHeight: 2,
                  borderLeft: line.startsWith('>') ? '2px solid var(--neon-blue)' : 'none',
                  paddingLeft: line.startsWith('>') ? '12px' : '0',
                  marginLeft: line.startsWith('>') ? '-12px' : '0',
                }}>
                  {line || '\u00a0'}
                </div>
              ))}
            </div>

            {/* Glow orb behind panel */}
            <div style={{
              position: 'absolute',
              bottom: '-60px',
              right: '-60px',
              width: 220,
              height: 220,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent 70%)',
              zIndex: -1,
            }} />
          </div>
        </div>
      </div>
    </section>
  );
}
