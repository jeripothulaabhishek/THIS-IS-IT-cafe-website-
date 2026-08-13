import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MENU_DATA } from '../data/menu';
import { SITE_CONFIG } from '../config/site';

gsap.registerPlugin(ScrollTrigger);

const MAIN_SPECIALS = MENU_DATA['Main Plates'];

export default function ArtisanalKitchen() {
  const containerRef = useRef(null);
  const zoomImageRef = useRef(null);

  useEffect(() => {
    // GSAP ScrollTrigger for zooming image out as we scroll by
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
      id="artisanal-kitchen"
      ref={containerRef}
      className="section-dark"
      style={{
        backgroundColor: '#0D0D0D',
        borderTop: '1px solid rgba(255,255,255,0.03)',
        borderBottom: '1px solid rgba(255,255,255,0.03)',
        overflow: 'hidden'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <div className="section-title-container">
          <span className="section-subtitle">Artisanal Kitchen</span>
          <h2 className="section-title">
            Fresh Seasonal <span>Plates</span>
          </h2>
        </div>

        {/* Editorial Layout Grid */}
        <div className="editorial-grid">
          {/* Left: Food Description list */}
          <div style={{ gridColumn: 'span 6', display: 'flex', flexDirection: 'column', gap: '2rem' }} className="kitchen-narrative">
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
              Thoughtfully Sourced, <br />
              <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>Expertly Prepared</span>
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem', lineHeight: '1.8' }}
            >
              At <strong>{SITE_CONFIG.name}</strong>, our kitchen brings together wholesome Mediterranean and modern bistro flavors. From rich truffle oil pastas to pressed artisan paninis, every dish is crafted with fresh locally sourced ingredients.
            </motion.p>

            {/* List of main items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
              {MAIN_SPECIALS.map((item, index) => (
                <motion.div
                  key={item.id}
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 style={{ fontFamily: 'var(--font-menu)', fontSize: '1.05rem', fontWeight: '600', color: '#FFFFFF', letterSpacing: '1px' }}>
                      {item.name}
                    </h4>
                    <span style={{ fontFamily: 'var(--font-menu)', fontWeight: '700', color: 'var(--accent)', fontSize: '0.95rem' }}>
                      {item.price}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', lineHeight: '1.5' }}>
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Giant zoom-photo with overlay */}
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
            className="kitchen-image-container"
          >
            {/* Zoom Image */}
            <img
              ref={zoomImageRef}
              src="/dining-hero.png"
              alt="Creamy Truffle Pasta at Ember & Oak Cafe"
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
                ⭐ House Favorite
              </span>
              <h4 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.4rem', color: '#FFFFFF', marginBottom: '0.4rem' }}>
                Creamy Truffle Pasta
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>
                Handcrafted fettuccine tossed in rich black truffle oil, aged parmesan, wild mushrooms, and garlic.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 968px) {
          .kitchen-narrative, .kitchen-image-container {
            grid-column: span 12 !important;
          }
          .kitchen-image-container {
            height: 380px !important;
          }
        }
      `}</style>
    </section>
  );
}
