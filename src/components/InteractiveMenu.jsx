import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_DATA } from '../data/menu';

export default function InteractiveMenu() {
  const [activeTab, setActiveTab] = useState('Coffee');
  const [hoveredItem, setHoveredItem] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setMousePosition({
      x: e.clientX,
      y: e.clientY
    });
  };

  return (
    <section id="menu" className="section-dark" style={{ borderTop: '1px solid rgba(255,255,255,0.03)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        
        {/* Section Header */}
        <div className="section-title-container">
          <span className="section-subtitle">Gastronomy</span>
          <h2 className="section-title">
            Explore <span>Our Menu</span>
          </h2>
        </div>

        {/* Tab Filters */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '4rem',
            flexWrap: 'wrap'
          }}
        >
          {Object.keys(MENU_DATA).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '0.8rem 2rem',
                borderRadius: '30px',
                border: '1px solid',
                borderColor: activeTab === tab ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                backgroundColor: activeTab === tab ? 'var(--accent)' : 'transparent',
                color: activeTab === tab ? 'var(--primary)' : '#FFFFFF',
                fontFamily: 'var(--font-menu)',
                fontWeight: '600',
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div style={{ position: 'relative' }} onMouseMove={handleMouseMove}>
          <motion.div
            layout
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '2rem 3rem',
            }}
            className="menu-grid"
          >
            <AnimatePresence mode="popLayout">
              {MENU_DATA[activeTab].map((item, idx) => (
                <motion.div
                  key={item.id || item.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  onMouseEnter={() => setHoveredItem(item)}
                  onMouseLeave={() => setHoveredItem(null)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingBottom: '1.5rem',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    cursor: 'crosshair',
                    position: 'relative'
                  }}
                >
                  <div style={{ paddingRight: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.5rem' }}>
                      <h4 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.4rem', fontWeight: '500', color: '#FFFFFF' }}>
                        {item.name}
                      </h4>
                      {item.badge && (
                        <span
                          style={{
                            fontSize: '0.65rem',
                            fontFamily: 'var(--font-menu)',
                            color: 'var(--accent)',
                            border: '1px solid var(--accent)',
                            padding: '1px 6px',
                            borderRadius: '10px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px'
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', lineHeight: '1.5' }}>
                      {item.desc}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontFamily: 'var(--font-menu)', fontWeight: '700', fontSize: '1.2rem', color: 'var(--accent)' }}>
                      {item.price}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Floating Luxury Hover Image Preview */}
          <AnimatePresence>
            {hoveredItem && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                style={{
                  position: 'fixed',
                  top: mousePosition.y + 20,
                  left: mousePosition.x + 20,
                  width: '240px',
                  height: '160px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  zIndex: 2000,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                  border: '2px solid var(--accent)',
                  pointerEvents: 'none'
                }}
              >
                <img
                  src={hoveredItem.image}
                  alt={hoveredItem.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .menu-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
