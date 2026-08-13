import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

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
                    <strong>{SITE_CONFIG.name}</strong><br />
                    {SITE_CONFIG.contact.address.street}<br />
                    {SITE_CONFIG.contact.address.area}, {SITE_CONFIG.contact.address.city}<br />
                    {SITE_CONFIG.contact.address.state} {SITE_CONFIG.contact.address.pincode}, {SITE_CONFIG.contact.address.country}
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
                    <a href={`tel:${SITE_CONFIG.contact.phone}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {SITE_CONFIG.contact.phone}
                    </a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Mail size={28} style={{ color: 'var(--highlight)', flexShrink: 0 }} />
                <div>
                  <h4 style={{ fontFamily: 'var(--font-menu)', fontSize: '1.05rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.4rem' }}>
                    Email
                  </h4>
                  <p style={{ fontSize: '0.95rem', color: 'rgba(0,0,0,0.65)', lineHeight: '1.6' }}>
                    <a href={`mailto:${SITE_CONFIG.contact.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {SITE_CONFIG.contact.email}
                    </a>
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
                    {SITE_CONFIG.hours.weekday}<br />
                    {SITE_CONFIG.hours.weekend}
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
              title="Ember &amp; Oak Café Location Map"
              src="https://maps.google.com/maps?q=Banjara%20Hills,%20Hyderabad&t=&z=14&ie=UTF8&iwloc=&output=embed"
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
