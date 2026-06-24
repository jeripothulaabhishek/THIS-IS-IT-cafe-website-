import { motion } from 'framer-motion';
import { Calendar, Heart, Award, Sparkles, Users } from 'lucide-react';

const EVENTS = [
  {
    title: 'Birthdays & Celebrations',
    icon: <Sparkles size={28} style={{ color: 'var(--highlight)' }} />,
    desc: 'Celebrate your special milestones in our cozy outdoor garden under hanging bistro lights. Tailored buffet packages available.',
    occasion: 'Birthday'
  },
  {
    title: 'Date Nights',
    icon: <Heart size={28} style={{ color: 'var(--highlight)' }} />,
    desc: 'Experience a quiet, romantic evening with candle-lit garden tables, custom food menus, and soft ambient lo-fi music.',
    occasion: 'Coffee Date'
  },
  {
    title: 'Team Meetups & Events',
    icon: <Users size={28} style={{ color: 'var(--highlight)' }} />,
    desc: 'Equipped with gigabit fiber internet, multiple power outlets, and wide modular tables, perfect for team co-working or meetings.',
    occasion: 'Meetup'
  },
  {
    title: 'Creative Workshops',
    icon: <Award size={28} style={{ color: 'var(--highlight)' }} />,
    desc: 'Host art sessions, book clubs, panel reviews, or project sessions in our spacious, sun-lit industrial glass lounge.',
    occasion: 'Work Session'
  }
];

export default function EventsGatherings() {
  const handleInquire = (occasion) => {
    // Set active occasion in state or local storage then scroll
    localStorage.setItem('this_is_it_selected_occasion', occasion);
    
    // Trigger custom event so the Reservation component updates instantly
    window.dispatchEvent(new Event('this_is_it_occasion_changed'));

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
            Events <span>& Private Bookings</span>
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
          {EVENTS.map((event, index) => (
            <motion.div
              key={event.title}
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
                <div style={{ marginBottom: '1.5rem' }}>{event.icon}</div>
                <h4 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.4rem', color: 'var(--text-dark)', fontWeight: '600', marginBottom: '0.8rem' }}>
                  {event.title}
                </h4>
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
                Inquire Now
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
