import { motion } from 'framer-motion';
import { Leaf, Flame, Compass } from 'lucide-react';

const COFFEE_PRODUCTS = [
  {
    name: 'Espresso Romano',
    notes: 'Dark chocolate, citrus peel, molasses',
    roast: 'Dark Roast',
    roastValue: 85,
    origin: 'Chikmagalur, India',
    desc: 'Intense and rich, pulled over a sliver of fresh lemon peel to highlight the underlying bright acidity.'
  },
  {
    name: 'Cappuccino Latte',
    notes: 'Toasted hazelnut, brown sugar, creamy',
    roast: 'Medium Roast',
    roastValue: 55,
    origin: 'Araku Valley, India',
    desc: 'Silky micro-foam poured over a double shot of our house espresso, creating a velvet-smooth mouthfeel.'
  },
  {
    name: 'Specialty Cold Brew',
    notes: 'Blueberry, jasmine, sweet honeycomb',
    roast: 'Light Roast',
    roastValue: 25,
    origin: 'Sidamo, Ethiopia',
    desc: 'Steeped cold for 18 hours to extract maximum floral sweetness and minimize bitterness. served over clear ice.'
  }
];

export default function CoffeeCulture() {
  return (
    <section id="coffee-culture" className="section-dark" style={{ overflow: 'hidden' }}>
      {/* Decorative Floating Beans (Simulated) */}
      <div className="bean-bg-container" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        {[
          { top: '10%', left: '8%', rotate: 45, scale: 0.8 },
          { top: '70%', left: '5%', rotate: 12, scale: 1.2 },
          { top: '30%', left: '85%', rotate: 90, scale: 1 },
          { top: '80%', left: '90%', rotate: 110, scale: 0.7 },
        ].map((item, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -15, 0],
              rotate: [item.rotate, item.rotate + 15, item.rotate]
            }}
            transition={{
              repeat: Infinity,
              duration: 5 + i * 2,
              ease: 'easeInOut'
            }}
            style={{
              position: 'absolute',
              top: item.top,
              left: item.left,
              transform: `rotate(${item.rotate}deg) scale(${item.scale})`,
              opacity: 0.08,
              fontSize: '2rem'
            }}
          >
            ☕
          </motion.div>
        ))}
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <div className="section-title-container">
          <span className="section-subtitle">Coffee Culture</span>
          <h2 className="section-title">
            Every Cup Tells <span>A Story</span>
          </h2>
        </div>

        {/* Editorial Grid Layout */}
        <div className="editorial-grid">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '2rem' }}
            className="editorial-narrative"
          >
            <h3 style={{ fontFamily: 'var(--font-headings)', fontSize: '2rem', fontStyle: 'italic', color: 'var(--accent)' }}>
              "More than just caffeine. It's a crafted experience."
            </h3>
            
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '1.1rem', lineHeight: '1.8' }}>
              At **This Is It Cafe**, we approach coffee as both a science and a ritual. Our beans are responsibly sourced from elite single-origin estates in India and East Africa. 
            </p>
            
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '1.1rem', lineHeight: '1.8' }}>
              We roast in-house in small batches, fine-tuning temperature profiles to preserve the terroir. Whether it's a precise 9bar espresso extraction or a slow, meditative pour-over, we celebrate the culture behind every bean.
            </p>

            {/* Icons Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Leaf style={{ color: 'var(--accent)' }} size={24} />
                <div>
                  <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>100% Arabica</h4>
                  <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>Single-origin estates</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Flame style={{ color: 'var(--accent)' }} size={24} />
                <div>
                  <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>In-House Roast</h4>
                  <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>Micro-batch roasted</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cards Column */}
          <div style={{ gridColumn: 'span 7', display: 'flex', flexDirection: 'column', gap: '2rem' }} className="editorial-cards">
            {COFFEE_PRODUCTS.map((coffee, index) => (
              <motion.div
                key={coffee.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="spotlight-card"
                style={{
                  padding: '2rem',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1.5fr',
                  gap: '2rem',
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  alignItems: 'center'
                }}
              >
                {/* Visual Label */}
                <div style={{ borderRight: '1px solid rgba(255,255,255,0.08)', paddingRight: '1.5rem' }}>
                  <span style={{ fontFamily: 'var(--font-menu)', color: 'var(--accent)', fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>
                    Origin Profile
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <Compass size={16} style={{ color: 'rgba(255,255,255,0.5)' }} />
                    <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>{coffee.origin}</span>
                  </div>

                  {/* Roast Level Indicator */}
                  <span style={{ fontFamily: 'var(--font-menu)', color: 'var(--accent)', fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>
                    Roast Level
                  </span>
                  <div style={{ width: '100%', height: '4px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '2px', position: 'relative', marginBottom: '0.5rem' }}>
                    <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${coffee.roastValue}%`, backgroundColor: 'var(--accent)', borderRadius: '2px' }} />
                    <div style={{ position: 'absolute', left: `${coffee.roastValue}%`, top: '-4px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#FFFFFF', transform: 'translateX(-50%)', border: '2px solid var(--accent)' }} />
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', fontWeight: '600' }}>{coffee.roast}</span>
                </div>

                {/* Details */}
                <div>
                  <h3 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem', color: '#FFFFFF' }}>{coffee.name}</h3>
                  <p style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--accent)', marginBottom: '1rem' }}>Tasting Notes: {coffee.notes}</p>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.6' }}>{coffee.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 968px) {
          .editorial-narrative, .editorial-cards {
            grid-column: span 12 !important;
          }
          .spotlight-card {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .spotlight-card div:first-child {
            border-right: none !important;
            border-bottom: 1px solid rgba(255,255,255,0.08) !important;
            padding-right: 0 !important;
            padding-bottom: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
