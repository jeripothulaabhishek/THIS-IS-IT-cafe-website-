import { motion } from 'framer-motion';
import { Wifi, Zap, Sofa, VolumeX, CheckCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const WORK_FEATURES = [
  {
    icon: <Wifi size={32} style={{ color: 'var(--accent)' }} />,
    title: 'Gigabit Fiber WiFi',
    desc: 'High-speed, uninterrupted internet connection throughout the indoor and outdoor seating zones.'
  },
  {
    icon: <Zap size={32} style={{ color: 'var(--accent)' }} />,
    title: 'Ample Power Sockets',
    desc: 'Dedicated charging sockets situated under almost every table to keep your devices charged.'
  },
  {
    icon: <Sofa size={32} style={{ color: 'var(--accent)' }} />,
    title: 'Comfortable Seating',
    desc: 'Ergonomic seating arrangements, wide tables, and plush lounge couches designed for long sessions.'
  },
  {
    icon: <VolumeX size={32} style={{ color: 'var(--accent)' }} />,
    title: 'Peaceful Ambiance',
    desc: 'Lo-fi beats, gentle lighting, sound-dampening architectural design, and silent pockets.'
  }
];

const WORK_IDEAL = [
  'Remote Work & Co-Working',
  'One-on-One Coffee Meetings',
  'Creative Brainstorm Sessions',
  'Casual Networking & Meetups'
];

export default function WorkChill() {
  return (
    <section id="work-chill" className="section-dark" style={{ borderTop: '1px solid rgba(255,255,255,0.03)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        
        {/* Section Title */}
        <div className="section-title-container">
          <span className="section-subtitle">A Space to Create</span>
          <h2 className="section-title">
            Work <span>& Chill</span>
          </h2>
        </div>

        {/* Layout Grid */}
        <div className="editorial-grid">
          {/* Left Column: Perfect For */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '2rem' }}
            className="work-left"
          >
            <h3 style={{ fontFamily: 'var(--font-headings)', fontSize: '2.2rem', color: '#FFFFFF', fontWeight: '400', lineHeight: '1.2' }}>
              Your Local <br />
              <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>Creative Sandbox</span>
            </h3>
            
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem', lineHeight: '1.8' }}>
              We know how hard it is to find a workspace that gets the environment right. At <strong>{SITE_CONFIG.name}</strong>, we don't rush you off. We've built an ecosystem where productivity meets coffee culture.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
              <span style={{ fontFamily: 'var(--font-menu)', fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: '600' }}>
                Perfect For:
              </span>
              {WORK_IDEAL.map((ideal, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <CheckCircle size={18} style={{ color: 'var(--accent)' }} />
                  <span style={{ fontSize: '1rem', fontWeight: '500', color: '#FFFFFF' }}>{ideal}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Amenities Grid */}
          <div style={{ gridColumn: 'span 7', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="work-right">
            {WORK_FEATURES.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="spotlight-card"
                style={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.2rem',
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px'
                }}
              >
                {feature.icon}
                <div>
                  <h4 style={{ fontFamily: 'var(--font-menu)', fontSize: '1.1rem', fontWeight: '600', color: '#FFFFFF', marginBottom: '0.5rem', letterSpacing: '0.5px' }}>
                    {feature.title}
                  </h4>
                  <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)', lineHeight: '1.6' }}>
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 968px) {
          .work-left {
            grid-column: span 12 !important;
          }
          .work-right {
            grid-column: span 12 !important;
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
