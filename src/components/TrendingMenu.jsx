import { Flame, Star } from 'lucide-react';

const TRENDING_ITEMS = [
  { name: 'Korean Fried Chicken', price: '₹480', tag: 'Spicy Glazed', rating: '4.9', category: 'Korean Kitchen' },
  { name: 'Alfredo Chicken Pasta', price: '₹520', tag: 'Creamy Parmesan', rating: '4.8', category: 'Italian Favorites' },
  { name: 'Butter Chicken Pizza', price: '₹580', tag: 'Stone Baked Fusion', rating: '4.7', category: 'Pizza Selection' },
  { name: 'Cappuccino Latte', price: '₹280', tag: 'Double Shot Arabica', rating: '4.9', category: 'Specialty Coffee' },
  { name: 'Spicy Korean Ramen', price: '₹460', tag: 'Hot Bone Broth', rating: '4.8', category: 'Korean Kitchen' },
  { name: 'Cinnamon French Toast', price: '₹480', tag: 'Brioche Custard', rating: '4.9', category: 'Brunch Club' }
];

export default function TrendingMenu() {
  // Duplicate array to ensure seamless looping marquee
  const itemsList = [...TRENDING_ITEMS, ...TRENDING_ITEMS];

  return (
    <section id="trending-menu" className="section-light" style={{ padding: '6rem 0', overflow: 'hidden' }}>
      
      {/* Small Header */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 3rem auto', padding: '0 20px', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        <Flame size={24} style={{ color: 'var(--highlight)' }} />
        <h3 style={{ fontFamily: 'var(--font-menu)', fontSize: '1rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-dark)' }}>
          Trending Today
        </h3>
        <div style={{ flexGrow: 1, height: '1px', backgroundColor: 'rgba(0,0,0,0.08)' }} />
      </div>

      {/* Loop Marquee Wrapper */}
      <div className="marquee-container">
        <div className="marquee-content">
          {itemsList.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'inline-flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                width: '320px',
                height: '180px',
                marginRight: '2rem',
                padding: '1.8rem',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(0, 0, 0, 0.04)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.02)',
                borderRadius: '12px',
                whiteSpace: 'normal', // allow wrapping inside cards
                verticalAlign: 'top'
              }}
            >
              <div>
                {/* Header row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-menu)', color: 'var(--highlight)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>
                    {item.category}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <Star size={12} fill="var(--accent)" stroke="var(--accent)" />
                    <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-dark)' }}>{item.rating}</span>
                  </div>
                </div>

                {/* Dish Name */}
                <h4 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.3rem', color: 'var(--text-dark)', fontWeight: '600', marginBottom: '0.8rem' }}>
                  {item.name}
                </h4>
              </div>

              {/* Footer Row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    backgroundColor: 'var(--bg-light)',
                    color: 'var(--text-dark)',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: '500'
                  }}
                >
                  {item.tag}
                </span>
                <span style={{ fontFamily: 'var(--font-menu)', fontWeight: '700', fontSize: '1.1rem', color: 'var(--text-dark)' }}>
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
