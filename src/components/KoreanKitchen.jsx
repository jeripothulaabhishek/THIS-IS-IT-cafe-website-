import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const KOREAN_SPECIALS = [
  { name: 'Korean Fried Chicken', desc: 'Double-fried extra-crispy chicken glazed in a sticky, sweet-savory Gochujang glaze.' },
  { name: 'Spicy Shin Ramen', desc: 'Rich bone broth, chewy hand-pulled noodles, spicy kimchi, soft egg, scallions, and signature spices.' },
  { name: 'Korean Chicken Wings', desc: 'Crunchy party wings tossed in garlic-soy glaze or hot pepper paste, served with pickled radish.' },
  { name: 'Spiced Chicken Dumplings', desc: 'Steamed or pan-seared Mandu stuffed with minced chicken, tofu, chives, and sesame soy dip.' }
];

export default function KoreanKitchen() {
  const containerRef = useRef(null);
  const zoomImageRef = useRef(null);

  useEffect(() => {
    // GSAP ScrollTrigger for zooming image out (from 1.3 to 1.0) as we scroll by
    const element = zoomImageRef.current;
    if (element) {
      gsap.fromTo(element,
        { scale: 1.3 },
        {
          scale: 1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }
  }, []);

  return (
    <section
      id="korean-kitchen"
      ref={containerRef}
      className="section-dark"
      style={{
        backgroundColor: '#0D0D0D', // extra dark depth
        borderTop: '1px solid rgba(255,255,255,0.03)',
        borderBottom: '1px solid rgba(255,255,255,0.03)',
        overflow: 'hidden'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <div className="section-title-container">
          <span className="section-subtitle">The Korean Kitchen</span>
          <h2 className="section-title">
            Seoul Food <span>Meets Sainikpuri</span>
          </h2>
        </div>

        {/* Editorial Layout Grid */}
        <div className="editorial-grid">
          {/* Left: Food Description list */}
          <div style={{ gridColumn: 'span 6', display: 'flex', flexDirection: 'column', gap: '2rem' }} className="korean-narrative">
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                fontFamily: 'var(--font-headings)',
                fontSize: '2.2rem',
                fontWeight: '400',
                color: '#FFFFFF',
                lineHeight: '1.2'
              }}
            >
              Cinematic Flavors, <br />
              <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>Double-Fried Crunch</span>
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem', lineHeight: '1.8' }}
            >
              We've brought authentic Korean café culture to Secunderabad. No shortcuts, no compromises. Our signature chicken is double-fried for that legendary shatteringly-crisp bite, coated in glazes imported straight from South Korea. 
            </motion.p>

            {/* List of items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
              {KOREAN_SPECIALS.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.2rem',
                    borderLeft: '2px solid var(--accent)',
                    paddingLeft: '1.2rem'
                  }}
                >
                  <h4 style={{ fontFamily: 'var(--font-menu)', fontSize: '1.05rem', fontWeight: '600', color: '#FFFFFF', letterSpacing: '1px' }}>
                    {item.name}
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', lineHeight: '1.5' }}>
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Giant zoom-photo with steam overlays */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              gridColumn: 'span 6',
              position: 'relative',
              height: '550px',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)'
            }}
            className="korean-image-container"
          >
            {/* Zoom Image */}
            <img
              ref={zoomImageRef}
              src="/korean-hero.png"
              alt="Crispy Korean chicken wings glazed"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(90%) contrast(105%)'
              }}
            />

            {/* Glass Card Overlay */}
            <div
              className="glass-panel"
              style={{
                position: 'absolute',
                bottom: '30px',
                left: '30px',
                right: '30px',
                padding: '1.5rem',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                zIndex: 10
              }}
            >
              <span style={{ fontFamily: 'var(--font-menu)', color: 'var(--accent)', fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>
                ⭐ Client Favorite
              </span>
              <h4 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.4rem', color: '#FFFFFF', marginBottom: '0.4rem' }}>
                Sweet Gochujang Glaze Wings
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>
                Tossed with dynamic spices, fried sesame seeds, garlic, and fresh spring onions. Served hot.
              </p>
            </div>

            {/* Local steam overlay on photo */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                opacity: 0.35,
                background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 40%)'
              }}
            >
              {/* Internal micro steam particles */}
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="steam-particle"
                  style={{
                    left: `${20 + i * 15}%`,
                    animationDelay: `${i * 1.5}s`,
                    animationDuration: '6s',
                    width: '30px',
                    height: '30px',
                    '--steam-drift': '15px'
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 968px) {
          .korean-narrative, .korean-image-container {
            grid-column: span 12 !important;
          }
          .korean-image-container {
            height: 380px !important;
          }
        }
      `}</style>
    </section>
  );
}
