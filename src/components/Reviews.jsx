import { Star } from 'lucide-react';

const REVIEWS_ROW_1 = [
  { name: 'Kunal K.', rating: 5, text: 'Tasty Food + Peaceful Environment + Soft Music = Good Vibes. Best spot in Sainikpuri.' },
  { name: 'Nisha Reddy', rating: 5, text: 'Cute place serving great specialty coffee and amazing gourmet thin-crust pizza.' },
  { name: 'Sameer Sen', rating: 4, text: 'Must try the Turkish eggs and french toast. The brunch layout is top-tier editorial!' }
];

const REVIEWS_ROW_2 = [
  { name: 'Aman Agarwal', rating: 5, text: 'The gigabit WiFi is incredibly fast, power sockets under tables make remote work a breeze.' },
  { name: 'Divya G.', rating: 5, text: 'Cinematic Korean Chicken! Shatteringly crisp wings glazed in real Gochujang.' },
  { name: 'Preeti Deshmukh', rating: 5, text: 'Beautiful outdoor garden cafe seating. Clean, peaceful and premium hospitality.' }
];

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
              <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--accent)' }}>4.3</div>
              <div>
                <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.3rem' }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill={i < 4 ? 'var(--accent)' : 'none'} stroke="var(--accent)" />
                  ))}
                </div>
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-menu)' }}>
                  2,345+ Google Reviews
                </span>
              </div>
            </div>
          </div>
          <div>
            <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.8' }}>
              We pride ourselves on delivering premium experiences. Don't just take our word for it—read through the feedback left by our vibrant Sainikpuri community of coffee aficionados, co-workers, and food lovers.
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
