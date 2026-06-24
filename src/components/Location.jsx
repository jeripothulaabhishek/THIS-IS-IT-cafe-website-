import { MapPin, Phone, Clock } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="section-light" style={{ padding: '8rem 2rem 4rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '4rem', alignItems: 'center' }} className="location-grid">
          {/* Details */}
          <div>
            <span className="section-subtitle" style={{ color: 'var(--highlight)' }}>Locate Us</span>
            <h2 className="section-title" style={{ color: 'var(--text-dark)', textAlign: 'left', marginBottom: '2.5rem' }}>
              Where To <span>Find Us</span>
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {/* Address */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                <MapPin size={28} style={{ color: 'var(--highlight)', flexShrink: 0 }} />
                <div>
                  <h4 style={{ fontFamily: 'var(--font-menu)', fontSize: '1.05rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.4rem' }}>
                    Address
                  </h4>
                  <p style={{ fontSize: '0.95rem', color: 'rgba(0,0,0,0.65)', lineHeight: '1.6' }}>
                    This Is It Cafe<br />
                    Plot No 185, Survey No 218/1/2<br />
                    5th Avenue, Vayupuri, Sainikpuri<br />
                    Secunderabad, Telangana 500094
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Phone size={28} style={{ color: 'var(--highlight)', flexShrink: 0 }} />
                <div>
                  <h4 style={{ fontFamily: 'var(--font-menu)', fontSize: '1.05rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.4rem' }}>
                    Call Us
                  </h4>
                  <p style={{ fontSize: '0.95rem', color: 'rgba(0,0,0,0.65)', lineHeight: '1.6' }}>
                    +91 74500 09494
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Clock size={28} style={{ color: 'var(--highlight)', flexShrink: 0 }} />
                <div>
                  <h4 style={{ fontFamily: 'var(--font-menu)', fontSize: '1.05rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.4rem' }}>
                    Hours
                  </h4>
                  <p style={{ fontSize: '0.95rem', color: 'rgba(0,0,0,0.65)', lineHeight: '1.6' }}>
                    Open Daily: 11:00 AM – 11:30 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Embed */}
          <div
            style={{
              height: '450px',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
              border: '1px solid rgba(0,0,0,0.05)'
            }}
            className="map-container"
          >
            <iframe
              title="This Is It Cafe Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.353381640194!2d78.5446059!3d17.4906024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1d15221.413526560783!2d78.5446059!3d17.4906024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9b4d3fa54e5b%3A0xeab5e85c2c774640!2sThis%20Is%20It%20Cafe!5e0!3m2!1sen!2sin!4v1719245000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 968px) {
          .location-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .map-container {
            height: 320px !important;
          }
        }
      `}</style>
    </section>
  );
}
