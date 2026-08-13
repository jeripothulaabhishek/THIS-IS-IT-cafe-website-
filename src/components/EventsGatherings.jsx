import { motion } from 'framer-motion';
import { Calendar, Heart, Award, Sparkles, Users } from 'lucide-react';
import { EVENTS_DATA } from '../data/events';

const ICON_MAP = {
  e1: <Sparkles size={28} style={{ color: 'var(--highlight)' }} />,
  e2: <Award size={28} style={{ color: 'var(--highlight)' }} />,
  e3: <Heart size={28} style={{ color: 'var(--highlight)' }} />,
  e4: <Users size={28} style={{ color: 'var(--highlight)' }} />
};

export default function EventsGatherings() {
  const handleInquire = (occasion) => {
    localStorage.setItem('ember_oak_selected_occasion', occasion);
    window.dispatchEvent(new Event('ember_oak_occasion_changed'));

    const element = document.getElementById('reservation');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="gatherings" className="section-light" style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        
        {/* Section Title */}
        <div className="section-title-container">
          <span className="section-subtitle" style={{ color: 'var(--highlight)' }}>Host Your Gatherings</span>
          <h2 className="section-title" style={{ color: 'var(--text-dark)' }}>
            Events <span>&amp; Private Bookings</span>
          </h2>
        </div>

        {/* Interactive Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.5rem',
            marginTop: '2rem'
          }}
          className="gatherings-grid"
        >
          {EVENTS_DATA.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(0,0,0,0.05)',
                borderRadius: '12px',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.02)',
                transition: 'transform 0.4s ease, box-shadow 0.4s ease'
              }}
              className="event-card"
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <div>{ICON_MAP[event.id] || <Sparkles size={28} style={{ color: 'var(--highlight)' }} />}</div>
                  <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-menu)', backgroundColor: 'var(--bg-light)', color: 'var(--highlight)', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase', fontWeight: '600' }}>
                    {event.badge}
                  </span>
                </div>
                <h4 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.4rem', color: 'var(--text-dark)', fontWeight: '600', marginBottom: '0.4rem' }}>
                  {event.title}
                </h4>
                <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-menu)', color: 'var(--highlight)', fontWeight: '600', display: 'block', marginBottom: '0.8rem' }}>
                  {event.schedule}
                </span>
                <p style={{ fontSize: '0.88rem', color: 'rgba(0,0,0,0.6)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  {event.desc}
                </p>
              </div>

              <button
                onClick={() => handleInquire(event.occasion)}
                style={{
                  background: 'none',
                  border: 'none',
                  borderBottom: '1px solid var(--highlight)',
                  color: 'var(--highlight)',
                  fontFamily: 'var(--font-menu)',
                  fontWeight: '600',
                  fontSize: '0.8rem',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  alignSelf: 'flex-start',
                  cursor: 'pointer',
                  paddingBottom: '2px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  transition: 'var(--transition-fast)'
                }}
                className="event-btn"
              >
                <Calendar size={14} />
                Reserve Event Spot
              </button>
            </motion.div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          .gatherings-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 576px) {
          .gatherings-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .event-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.06) !important;
        }
        .event-btn:hover {
          color: var(--text-dark) !important;
          border-color: var(--text-dark) !important;
        }
      `}</style>
    </section>
  );
}
