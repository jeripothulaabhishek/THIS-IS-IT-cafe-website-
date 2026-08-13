import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Menu, X, Coffee } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const NAV_ITEMS = [
  { label: 'Coffee Culture', id: 'coffee-culture' },
  { label: 'Artisanal Kitchen', id: 'artisanal-kitchen' },
  { label: 'Brunch Club', id: 'brunch-club' },
  { label: 'Work & Chill', id: 'work-chill' },
  { label: 'Gatherings', id: 'gatherings' },
  { label: 'Menu', id: 'menu' },
  { label: 'Gallery', id: 'gallery' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLogoClick = () => {
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`glass-panel`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        padding: scrolled ? '1rem 2rem' : '1.5rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'var(--transition-smooth)',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid transparent',
        backgroundColor: scrolled ? 'rgba(18, 18, 18, 0.85)' : 'rgba(18, 18, 18, 0.3)',
      }}
    >
      {/* Brand Logo */}
      <div
        onClick={handleLogoClick}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          cursor: 'pointer',
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.4rem',
          fontWeight: '700',
          letterSpacing: '1px',
          color: '#FFFFFF'
        }}
      >
        <Coffee size={24} style={{ color: 'var(--accent)' }} />
        <span>{SITE_CONFIG.shortName}</span>
      </div>

      {/* Desktop Navigation Links */}
      <ul
        style={{
          display: 'flex',
          listStyle: 'none',
          gap: '2rem',
          alignItems: 'center',
        }}
        className="desktop-menu"
      >
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: '#FFFFFF',
                fontFamily: 'var(--font-menu)',
                fontSize: '0.85rem',
                fontWeight: '500',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                cursor: 'pointer',
                transition: 'var(--transition-fast)',
                position: 'relative'
              }}
              className="nav-link"
            >
              {item.label}
            </button>
          </li>
        ))}
        {/* Admin Dashboard QuickLink */}
        <li>
          <Link
            to="/admin"
            style={{
              color: 'rgba(255, 255, 255, 0.4)',
              fontFamily: 'var(--font-menu)',
              fontSize: '0.85rem',
              fontWeight: '500',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              textDecoration: 'none',
              transition: 'var(--transition-fast)'
            }}
            className="nav-link-admin"
          >
            Admin
          </Link>
        </li>
      </ul>

      {/* CTA Button */}
      <div className="desktop-menu">
        <button
          onClick={() => handleNavClick('reservation')}
          className="magnetic-btn btn-primary"
          style={{
            padding: '0.6rem 1.4rem',
            fontSize: '0.8rem',
          }}
        >
          Reserve Table
        </button>
      </div>

      {/* Mobile Toggle */}
      <div
        className="mobile-toggle"
        onClick={() => setIsOpen(!isOpen)}
        style={{ cursor: 'pointer', display: 'none', color: '#FFFFFF' }}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          className="glass-panel"
          style={{
            position: 'fixed',
            top: '70px',
            left: 0,
            width: '100%',
            height: 'calc(100vh - 70px)',
            backgroundColor: 'rgba(18, 18, 18, 0.95)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2rem',
            zIndex: 999,
          }}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: '#FFFFFF',
                fontFamily: 'var(--font-menu)',
                fontSize: '1.1rem',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                cursor: 'pointer'
              }}
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/admin"
            onClick={() => setIsOpen(false)}
            style={{
              color: 'rgba(255,255,255,0.6)',
              fontFamily: 'var(--font-menu)',
              fontSize: '1.1rem',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              textDecoration: 'none'
            }}
          >
            Admin
          </Link>
          <button
            onClick={() => handleNavClick('reservation')}
            className="magnetic-btn btn-primary"
            style={{
              padding: '0.8rem 1.8rem',
              fontSize: '0.85rem'
            }}
          >
            Reserve Table
          </button>
        </div>
      )}

      {/* Embed responsive media queries directly in component styles */}
      <style>{`
        @media (max-width: 968px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -4px;
          left: 0;
          background-color: var(--accent);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-link:hover {
          color: var(--accent) !important;
        }
        .nav-link-admin:hover {
          color: #FFFFFF !important;
        }
      `}</style>
    </nav>
  );
}
