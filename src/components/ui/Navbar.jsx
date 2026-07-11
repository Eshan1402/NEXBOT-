import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

/**
 * Navbar — Fixed top bar. Becomes frosted glass on scroll.
 */
const navLinks = [
  { href: '#about',        label: 'About'       },
  { href: '#products',     label: 'Products'    },
  { href: '#technology',   label: 'Technology'  },
  { href: '#gallery',      label: 'Gallery'     },
  { href: '#contact',      label: 'Contact'     },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      {/* Logo */}
      <a href="#" className="navbar-logo" onClick={e => handleLinkClick(e, '#')}>
        NEX<span style={{ color: 'var(--neon-blue)' }}>BOT</span>
      </a>

      {/* Desktop links */}
      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(link => (
          <li key={link.href}>
            <a
              className="nav-link"
              href={link.href}
              onClick={e => handleLinkClick(e, link.href)}
            >
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <a
            className="btn-neon"
            href="#contact"
            onClick={e => handleLinkClick(e, '#contact')}
            style={{ padding: '10px 24px', fontSize: '0.75rem' }}
          >
            <span>Deploy Now</span>
          </a>
        </li>
      </ul>

      {/* Mobile hamburger */}
      <button
        className="mobile-nav-btn"
        onClick={() => setMenuOpen(prev => !prev)}
        aria-label="Toggle menu"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        {menuOpen
          ? <X color="var(--neon-blue)" size={24} />
          : <Menu color="white" size={24} />
        }
      </button>
    </nav>
  );
}
