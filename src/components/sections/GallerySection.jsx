import { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const images = [
  { src: '/images/gallery1.png', caption: 'NX-BETA in Industrial Deploy', span: 'tall' },
  { src: '/images/gallery2.png', caption: 'NX-ALPHA Precision Welding'                },
  { src: '/images/gallery3.png', caption: 'NX-GAMMA Aerial Fleet'                     },
  { src: '/images/gallery4.png', caption: 'NEXBOT Command Center'                     },
  { src: '/images/gallery5.png', caption: 'NX-BETA Urban Navigation'                  },
  { src: '/images/gallery6.png', caption: 'Research & Development Lab'                },
];

/**
 * GallerySection — Masonry-style image grid with 3D tilt hover effect.
 */
export default function GallerySection() {
  const sectionRef  = useRef();
  const headerRef   = useRef();
  const cardRefs    = useRef([]);

  // 3D tilt per-card on mouse move
  const handleMouseMove = useCallback((e, idx) => {
    const card = cardRefs.current[idx];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    gsap.to(card, {
      rotateY: x * 14,
      rotateX: -y * 10,
      scale: 1.03,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 800,
    });
  }, []);

  const handleMouseLeave = useCallback((idx) => {
    const card = cardRefs.current[idx];
    if (!card) return;
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
    });
  }, []);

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
        cardRefs.current.filter(Boolean),
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section" id="gallery" ref={sectionRef}>
      <div className="container">
        <div ref={headerRef} style={{ opacity: 0, marginBottom: 60 }}>
          <div className="section-tag">Gallery</div>
          <h2 className="section-title">
            NEXBOT in <span className="gradient-text">Action</span>
          </h2>
          <p className="section-desc">
            Real deployments. Real environments. Real results.
          </p>
        </div>

        {/* Gallery grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(2, 260px)',
          gap: 12,
        }}>
          {images.map((img, i) => (
            <div
              key={i}
              ref={el => (cardRefs.current[i] = el)}
              className="gallery-card"
              style={{
                opacity: 0,
                gridRow: i === 0 ? 'span 2' : 'span 1',
                transformStyle: 'preserve-3d',
                cursor: 'none',
              }}
              onMouseMove={e => handleMouseMove(e, i)}
              onMouseLeave={() => handleMouseLeave(i)}
            >
              <img
                src={img.src}
                alt={img.caption}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              {/* Neon frame on hover */}
              <div style={{
                position: 'absolute',
                inset: 0,
                border: '1px solid transparent',
                transition: 'border-color 0.3s',
                pointerEvents: 'none',
              }} className="gallery-frame" />
              {/* Caption overlay */}
              <div className="gallery-overlay">
                <div>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.6rem',
                    color: 'var(--neon-blue)',
                    letterSpacing: '0.2em',
                    marginBottom: 4,
                  }}>
                    NEXBOT DEPLOY
                  </div>
                  <div className="gallery-caption">{img.caption}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .gallery-card:hover .gallery-frame {
          border-color: rgba(0, 212, 255, 0.5);
          box-shadow: inset 0 0 20px rgba(0, 212, 255, 0.05);
        }
        @media (max-width: 968px) {
          .gallery-grid-inner {
            grid-template-columns: repeat(2, 1fr) !important;
            grid-template-rows: auto !important;
          }
        }
        @media (max-width: 640px) {
          .gallery-grid-inner {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto !important;
          }
        }
      `}</style>
    </section>
  );
}
