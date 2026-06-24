import { motion } from 'framer-motion';

const GALLERY_ITEMS = [
  { image: '/coffee-hero.png', handle: '@coffee_lover_hyd', caption: 'Starting the workday right with single-origin espresso.' },
  { image: '/garden-hero.png', handle: '@sainikpuri_vibes', caption: 'Fairy lights and coffee dates are unmatched here.' },
  { image: '/korean-hero.png', handle: '@foodie_journey', caption: 'Legit the best Korean Fried Chicken in Secunderabad!' },
  { image: '/brunch-main.png', handle: '@brunch_queen', caption: 'Poached perfection. Turkish Eggs for breakfast today!' },
  { image: '/coffee-hero.png', handle: '@work_from_anywhere', caption: 'High-speed internet + power outlets = remote work heaven.' },
  { image: '/garden-hero.png', handle: '@this_is_it_fan', caption: 'A peaceful green escape right in the middle of Vayupuri.' }
];

export default function CommunityGallery() {
  return (
    <section id="gallery" className="section-light" style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        
        {/* Section Header */}
        <div className="section-title-container">
          <span className="section-subtitle" style={{ color: 'var(--highlight)' }}>Loved By 2,300+ Guests</span>
          <h2 className="section-title" style={{ color: 'var(--text-dark)' }}>
            The Community <span>Wall</span>
          </h2>
        </div>

        {/* Masonry Column Count Grid */}
        <div className="masonry-grid">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.15 }}
              style={{
                breakInside: 'avoid',
                marginBottom: '1.5rem',
                position: 'relative',
                borderRadius: '12px',
                overflow: 'hidden',
                cursor: 'pointer',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
              }}
              className="gallery-card"
            >
              <img
                src={item.image}
                alt={item.caption}
                style={{
                  width: '100%',
                  display: 'block',
                  transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                className="gallery-img"
              />
              
              {/* Card Overlay on Hover */}
              <div
                className="gallery-overlay"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  opacity: 0,
                  transition: 'opacity 0.4s ease',
                  zIndex: 2
                }}
              >
                <span style={{ fontFamily: 'var(--font-menu)', color: 'var(--accent)', fontWeight: '600', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                  {item.handle}
                </span>
                <p style={{ color: '#FFFFFF', fontSize: '0.85rem', lineHeight: '1.4' }}>
                  "{item.caption}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .masonry-grid {
          column-count: 3;
          column-gap: 1.5rem;
          width: 100%;
        }
        @media (max-width: 968px) {
          .masonry-grid {
            column-count: 2;
          }
        }
        @media (max-width: 576px) {
          .masonry-grid {
            column-count: 1;
          }
        }
        .gallery-card:hover .gallery-img {
          transform: scale(1.05);
        }
        .gallery-card:hover .gallery-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </section>
  );
}
