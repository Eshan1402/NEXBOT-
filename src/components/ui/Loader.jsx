import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

/**
 * Loader — Full-screen preloader with animated logo + progress bar.
 * Fades out once `progress` reaches 100%.
 */
export default function Loader({ onComplete }) {
  const overlayRef = useRef(null);
  const logoRef = useRef(null);
  const barRef = useRef(null);
  const textRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING SYSTEMS');

  const statuses = [
    'INITIALIZING SYSTEMS',
    'LOADING NEURAL CORE',
    'CALIBRATING SERVOS',
    'SYNCING SENSORS',
    'NEXBOT ONLINE',
  ];

  useEffect(() => {
    // Animate logo entrance
    gsap.fromTo(
      logoRef.current,
      { opacity: 0, letterSpacing: '0.8em', scale: 0.9 },
      { opacity: 1, letterSpacing: '0.3em', scale: 1, duration: 1, ease: 'power3.out' }
    );

    // Simulate loading progress
    let current = 0;
    const interval = setInterval(() => {
      const increment = Math.random() * 18 + 4;
      current = Math.min(current + increment, 100);
      setProgress(Math.floor(current));

      // Update status text based on progress
      const idx = Math.min(Math.floor((current / 100) * statuses.length), statuses.length - 1);
      setStatusText(statuses[idx]);

      if (current >= 100) {
        clearInterval(interval);
        // Short pause then fade out
        setTimeout(() => {
          gsap.to(overlayRef.current, {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete,
          });
        }, 600);
      }
    }, 180);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader-overlay" ref={overlayRef}>
      {/* Hex spinner */}
      <div className="hex-spinner" />

      {/* Logo */}
      <div className="loader-logo" ref={logoRef}>
        NEXBOT
      </div>

      {/* Progress bar */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <div className="loader-bar-track" ref={barRef}>
          <div className="loader-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="loader-text" ref={textRef}>
          {statusText} &nbsp; {progress}%
        </div>
      </div>
    </div>
  );
}
