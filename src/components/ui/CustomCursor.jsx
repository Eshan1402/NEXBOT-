import { useEffect, useRef } from 'react';

/**
 * CustomCursor — Replaces the default cursor with a neon dot + ring.
 * Expands when hovering interactive elements.
 * Hidden on mobile (touch) devices.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let animId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Dot follows instantly
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    };

    // Ring lags behind with lerp
    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);

    // Expand on hover over interactive elements
    const onEnter = () => {
      dot.classList.add('expanded');
      ring.classList.add('expanded');
    };
    const onLeave = () => {
      dot.classList.remove('expanded');
      ring.classList.remove('expanded');
    };

    const interactables = document.querySelectorAll(
      'a, button, .product-card, .gallery-card, .social-btn, .btn-neon, [data-cursor]'
    );
    interactables.forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animId);
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}
