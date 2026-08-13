import { Star } from 'lucide-react';
import { REVIEWS_ROW_1, REVIEWS_ROW_2 } from '../data/testimonials';
import { SITE_CONFIG } from '../config/site';

export default function Reviews() {
  const list1 = [...REVIEWS_ROW_1, ...REVIEWS_ROW_1, ...REVIEWS_ROW_1];
  const list2 = [...REVIEWS_ROW_2, ...REVIEWS_ROW_2, ...REVIEWS_ROW_2];

  return (
    <section id="reviews" className="section-dark" style={{ borderTop: '1px solid rgba(255,255,255,0.03)', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        
        {/* Rating Metrics Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 2fr',
            gap: '3rem',
            alignItems: 'center',
            marginBottom: '4rem'
          }}
          className="reviews-header-grid"
        >
          <div>
            <span className="section-subtitle">Testimonials</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              Loved By <span>Our Guests</span>
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--accent)' }}>4.9</div>
              <div>
                <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.3rem' }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="var(--accent)" stroke="var(--accent)" />
                  ))}
                </div>
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-menu)' }}>
                  Demo Customer Reviews
                </span>
              </div>
            </div>
          </div>
          <div>
            <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.8' }}>
              We pride ourselves on delivering premium culinary experiences at <strong>{SITE_CONFIG.name}</strong>. Here is sample feedback from our community of coffee aficionados, remote workers, and food lovers.
            </p>
          </div>
        </div>

      </div>

      {/* Marquee row 1: moves left */}
      <div className="marquee-container" style={{ marginBottom: '1.5rem' }}>
        <div className="marquee-content" style={{ animationDuration: '40s' }}>
          {list1.map((rev, idx) => (
            <div
              key={idx}
              className="glass-panel"
              style={{
                width: '380px',
                padding: '2rem',
                marginRight: '1.5rem',
                borderRadius: '12px',
                whiteSpace: 'normal',
                display: 'inline-flex',
                flexDirection: 'column',
                gap: '1rem',
                border: '1px solid rgba(255,255,255,0.04)'
              }}
            >
              <div style={{ display: 'flex', gap: '0.2rem' }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill={i < rev.rating ? 'var(--accent)' : 'none'} stroke="var(--accent)" />
                ))}
              </div>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', fontStyle: 'italic' }}>
                "{rev.text}"
              </p>
              <span style={{ fontFamily: 'var(--font-menu)', fontSize: '0.8rem', fontWeight: '600', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                - {rev.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee row 2: moves right */}
      <div className="marquee-container">
        <div className="marquee-content reverse" style={{ animationDuration: '40s' }}>
          {list2.map((rev, idx) => (
            <div
              key={idx}
              className="glass-panel"
              style={{
                width: '380px',
                padding: '2rem',
                marginRight: '1.5rem',
                borderRadius: '12px',
                whiteSpace: 'normal',
                display: 'inline-flex',
                flexDirection: 'column',
                gap: '1rem',
                border: '1px solid rgba(255,255,255,0.04)'
              }}
            >
              <div style={{ display: 'flex', gap: '0.2rem' }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill={i < rev.rating ? 'var(--accent)' : 'none'} stroke="var(--accent)" />
                ))}
              </div>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', fontStyle: 'italic' }}>
                "{rev.text}"
              </p>
              <span style={{ fontFamily: 'var(--font-menu)', fontSize: '0.8rem', fontWeight: '600', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                - {rev.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .reviews-header-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
