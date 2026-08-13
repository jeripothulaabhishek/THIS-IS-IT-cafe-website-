import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONFIG } from '../config/site';

const HERO_SLIDES = [
  { image: '/coffee-hero.png', alt: 'Specialty Coffee Pouring at Ember & Oak' },
  { image: '/dining-hero.png', alt: 'Artisanal Truffle Pasta at Ember & Oak' },
  { image: '/garden-hero.png', alt: 'Cozy Courtyard Patio at Ember & Oak' }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const spotlightRef = useRef(null);

  // Background slideshow transition
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(slideTimer);
  }, []);

  // Track mouse coordinates for spotlight overlay
  const handleMouseMove = (e) => {
    if (spotlightRef.current) {
      const rect = spotlightRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Generate steam particles
  const steamParticles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    left: `${15 + Math.random() * 70}%`,
    delay: `${Math.random() * 8}s`,
    duration: `${8 + Math.random() * 6}s`,
    size: `${30 + Math.random() * 50}px`,
    drift: `${-40 + Math.random() * 80}px`
  }));

  return (
    <section
      ref={spotlightRef}
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: '#111',
        textAlign: 'center',
        // Set CSS variables for spotlight effect
        '--mouse-x': `${mousePos.x}px`,
        '--mouse-y': `${mousePos.y}px`
      }}
      className="spotlight-container"
    >
      {/* Background Image Carousel */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.6, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `url(${HERO_SLIDES[currentSlide].image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'brightness(60%) contrast(110%)'
            }}
          />
        </AnimatePresence>
      </div>

      {/* Glassy Spotlight Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle 450px at var(--mouse-x) var(--mouse-y), rgba(196, 154, 108, 0.15), transparent 75%)',
          zIndex: 1,
          pointerEvents: 'none'
        }}
      />

      {/* Floating Steam Overlay */}
      <div className="steam-container" style={{ zIndex: 2 }}>
        {steamParticles.map((particle) => (
          <div
            key={particle.id}
            className="steam-particle"
            style={{
              left: particle.left,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
              width: particle.size,
              height: particle.size,
              '--steam-drift': particle.drift
            }}
          />
        ))}
      </div>

      {/* Gradient Bottom Shadow */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '25vh',
          background: 'linear-gradient(to top, #1F1F1F 0%, transparent 100%)',
          zIndex: 2,
          pointerEvents: 'none'
        }}
      />

      {/* Hero Content */}
      <div style={{ zIndex: 3, maxWidth: '850px', padding: '0 20px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span
            style={{
              fontFamily: 'var(--font-menu)',
              color: 'var(--accent)',
              textTransform: 'uppercase',
              letterSpacing: '5px',
              fontSize: '0.85rem',
              fontWeight: '600',
              marginBottom: '1.5rem',
              display: 'block'
            }}
          >
            SPECIALTY COFFEE & MODERN CAFÉ DINING
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          style={{
            fontFamily: 'var(--font-headings)',
            fontSize: 'clamp(3.2rem, 7.5vw, 6rem)',
            color: '#FFFFFF',
            lineHeight: '1.1',
            fontWeight: '700',
            letterSpacing: '2px',
            marginBottom: '1rem'
          }}
        >
          {SITE_CONFIG.name}
        </motion.h1>

        {/* Text Reveal Sequence */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
          {['Crafted Slowly.', 'Served Warmly.'].map((phrase, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.2, duration: 0.6 }}
              style={{
                fontFamily: 'var(--font-headings)',
                fontStyle: 'italic',
                fontSize: 'clamp(1.2rem, 3vw, 2.2rem)',
                color: index === 0 ? 'var(--accent)' : '#FFFFFF',
                fontWeight: '400'
              }}
            >
              {phrase}
            </motion.span>
          ))}
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button
            onClick={() => handleScrollTo('reservation')}
            className="magnetic-btn btn-primary"
            style={{ minWidth: '170px' }}
          >
            Reserve Table
          </button>
          <button
            onClick={() => handleScrollTo('menu')}
            className="magnetic-btn btn-secondary"
            style={{ minWidth: '170px' }}
          >
            Explore Menu
          </button>
        </motion.div>
      </div>

      {/* Floating Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{
          position: 'absolute',
          bottom: '40px',
          zIndex: 3,
          cursor: 'pointer',
          opacity: 0.6
        }}
        onClick={() => handleScrollTo('coffee-culture')}
      >
        <span
          style={{
            fontFamily: 'var(--font-menu)',
            fontSize: '0.75rem',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '8px'
          }}
        >
          Scroll to explore
        </span>
        <div
          style={{
            width: '24px',
            height: '40px',
            border: '2px solid #FFFFFF',
            borderRadius: '12px',
            margin: '0 auto',
            position: 'relative'
          }}
        >
          <div
            style={{
              width: '4px',
              height: '8px',
              backgroundColor: 'var(--accent)',
              borderRadius: '2px',
              position: 'absolute',
              top: '8px',
              left: '50%',
              transform: 'translateX(-50%)'
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
