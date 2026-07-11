import { useState, useEffect } from 'react';

// UI
import Loader       from './components/ui/Loader';
import Navbar       from './components/ui/Navbar';
import CustomCursor from './components/ui/CustomCursor';
import RoboChat    from './components/ui/RoboChat';

// Sections
import HeroSection         from './components/sections/HeroSection';
import AboutSection        from './components/sections/AboutSection';
import ProductsSection     from './components/sections/ProductsSection';
import TechnologySection   from './components/sections/TechnologySection';
import GallerySection      from './components/sections/GallerySection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import ContactSection      from './components/sections/ContactSection';

// Detect mobile device
function useIsMobile() {
  const [mobile, setMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return mobile;
}

/**
 * App — Root component.
 * Manages the loading state and renders all page sections once ready.
 */
export default function App() {
  const [loaded, setLoaded] = useState(false);
  const isMobile = useIsMobile();

  return (
    <>
      {/* Scanline overlay for sci-fi CRT texture */}
      <div className="scanline-overlay" />

      {/* Preloader — shown until 3D assets are ready */}
      {!loaded && (
        <Loader onComplete={() => setLoaded(true)} />
      )}

      {/* Custom cursor — desktop only */}
      {!isMobile && <CustomCursor />}

      {/* Main site content */}
      <div style={{
        opacity: loaded ? 1 : 0,
        transition: 'opacity 0.5s ease',
        background: 'var(--bg-primary)',
        minHeight: '100vh',
      }}>
        <Navbar />

        <main>
          <HeroSection         isMobile={isMobile} />
          <AboutSection        />
          <ProductsSection     />
          <TechnologySection   />
          <GallerySection      />
          <TestimonialsSection />
          <ContactSection      />
        </main>

        {/* Floating AI Chatbot */}
        <RoboChat />
      </div>
    </>
  );
}
