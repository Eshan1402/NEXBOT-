import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import RobotScene from '../3d/RobotScene';
import GlowButton from '../ui/GlowButton';
import { ArrowDown, Cpu, Zap } from 'lucide-react';

/**
 * HeroSection — Two-column split layout.
 *  Left col  → 3D robot canvas (contained, perfectly aligned)
 *  Right col → headline + tagline + CTA + stats
 */
export default function HeroSection({ isMobile }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  const labelRef    = useRef();
  const subtitleRef = useRef();
  const ctaRef      = useRef();

  // Normalize mouse relative to the whole window for robot head tracking
  const onMouseMove = useCallback((e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    setMousePos({ x, y });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [onMouseMove]);

  // GSAP entrance for right-column text
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.4 });

      tl.fromTo(labelRef.current,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }
      )
      .fromTo('.hero-char',
        { y: '110%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 0.9, ease: 'power4.out', stagger: 0.04 },
        '-=0.3'
      )
      .fromTo(subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(ctaRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      );
    });

    return () => ctx.revert();
  }, []);

  const title   = 'NEXBOT';
  const tagline = 'AUTONOMY REDEFINED';

  return (
    <section className="hero-section" id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>

      {/* Subtle full-bg grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(139,92,246,0.035) 1px, transparent 1px),
          linear-gradient(90deg, rgba(139,92,246,0.035) 1px, transparent 1px)
        `,
        backgroundSize: '72px 72px',
        maskImage: 'radial-gradient(ellipse at 40% 50%, black 20%, transparent 75%)',
        WebkitMaskImage: 'radial-gradient(ellipse at 40% 50%, black 20%, transparent 75%)',
        pointerEvents: 'none',
      }} />

      {/* Two-column split */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        maxWidth: '1280px',
        margin: '0 auto',
        padding: isMobile ? '100px 20px 60px' : '100px 40px 60px',
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap: isMobile ? '40px' : '0',
        alignItems: 'center',
        minHeight: '100vh',
      }}>

        {/* ── LEFT: 3D Robot ── */}
        <div style={{
          position: 'relative',
          height: isMobile ? '320px' : '100vh',
          maxHeight: isMobile ? '320px' : '760px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          order: isMobile ? 1 : 0,
        }}>
          {/* Radial glow behind robot */}
          <div style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at 50% 55%, rgba(139,92,246,0.12) 0%, rgba(34,211,238,0.04) 45%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          {/* Canvas container — fills left column */}
          <div style={{ position: 'absolute', inset: 0 }}>
            <RobotScene mousePos={mousePos} scrollY={scrollY} isMobile={isMobile} />
          </div>
        </div>

        {/* ── RIGHT: Text content ── */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingLeft: isMobile ? 0 : '48px',
          order: isMobile ? 0 : 1,
        }}>

          {/* Label */}
          <div ref={labelRef} className="hero-label" style={{ opacity: 0 }}>
            <Cpu size={11} />
            Next-Gen Robotics · Est. 2024
          </div>

          {/* Title */}
          <h1 className="hero-title" style={{ marginBottom: '20px' }}>
            {title.split('').map((char, i) => (
              <span key={i} className="word-wrap" style={{ display: 'inline-block' }}>
                <span className="hero-char" style={{ display: 'inline-block', opacity: 0 }}>
                  {char}
                </span>
              </span>
            ))}
            <br />
            <span
              className="gradient-text"
              style={{ fontSize: '0.4em', letterSpacing: '0.16em', fontWeight: 600 }}
            >
              {tagline}
            </span>
          </h1>

          {/* Subtitle */}
          <p ref={subtitleRef} className="hero-sub" style={{ opacity: 0, maxWidth: '440px' }}>
            Advanced autonomous robotic systems engineered for the impossible.
            Where artificial intelligence meets mechanical perfection.
          </p>

          {/* CTA */}
          <div ref={ctaRef} className="hero-cta" style={{ opacity: 0, marginBottom: '48px' }}>
            <GlowButton variant="filled" href="#products">
              <Zap size={14} />
              Explore Robots
            </GlowButton>
            <GlowButton variant="outline" href="#technology">
              Our Technology
            </GlowButton>
          </div>

          {/* Stats row */}
          <div style={{
            display: 'flex',
            gap: '36px',
            paddingTop: '28px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            flexWrap: 'wrap',
          }}>
            {[
              { val: '500+',  label: 'Robots Deployed' },
              { val: '40+',   label: 'Countries'        },
              { val: '99.9%', label: 'Uptime'           },
            ].map(s => (
              <div key={s.label}>
                <div style={{
                  fontSize: '1.55rem',
                  fontWeight: 900,
                  background: 'linear-gradient(135deg, var(--accent), var(--cyan))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  lineHeight: 1,
                }}>
                  {s.val}
                </div>
                <div style={{
                  fontSize: '0.68rem',
                  color: 'var(--text-muted)',
                  marginTop: 5,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator">
        <span className="scroll-text">Scroll</span>
        <div className="scroll-line" />
        <ArrowDown size={14} color="var(--accent)" />
      </div>
    </section>
  );
}
