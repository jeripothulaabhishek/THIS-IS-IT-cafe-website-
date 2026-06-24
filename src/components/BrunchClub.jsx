import { motion } from 'framer-motion';

const BRUNCH_ITEMS = [
  {
    name: 'Turkish Eggs (Cilbir)',
    desc: 'Garlic-infused warm Greek yogurt topped with two perfectly poached eggs, a generous pool of hot spiced chili butter, fresh aromatic dill sprigs, and toasted artisanal sourdough slices.',
    price: '₹550'
  },
  {
    name: 'Cinnamon French Toast',
    desc: 'Thick-cut artisanal brioche bread soaked in rich egg-cinnamon custard, pan-caramelized and served with organic maple syrup, fresh farm berries, and house-made vanilla bean whip.',
    price: '₹480'
  },
  {
    name: 'Classic Waffles',
    desc: 'Golden, crispy Belgian waffles dusted with powdered sugar, topped with fresh sliced banana, organic strawberries, warm milk chocolate drizzle, and salted whipped butter.',
    price: '₹420'
  }
];

export default function BrunchClub() {
  return (
    <section id="brunch-club" className="section-light" style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <div className="section-title-container">
          <span className="section-subtitle" style={{ color: 'var(--highlight)' }}>The Weekend Ritual</span>
          <h2 className="section-title" style={{ color: 'var(--text-dark)' }}>
            Welcome To <span>Brunch Club</span>
          </h2>
        </div>

        {/* Magazine Editorial Grid */}
        <div className="editorial-grid">
          {/* Left Column: Magazine Narrative & Dishes */}
          <div style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '2.5rem' }} className="brunch-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 style={{ fontFamily: 'var(--font-headings)', fontSize: '2.5rem', fontWeight: '400', color: 'var(--text-dark)', fontStyle: 'italic', marginBottom: '1rem', lineHeight: '1.2' }}>
                Slow Mornings, <br />
                Artisanal Plates.
              </h3>
              <div style={{ width: '60px', height: '1px', backgroundColor: 'var(--highlight)', margin: '1rem 0' }} />
              <p style={{ color: 'rgba(0,0,0,0.65)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                Brunch isn't just a meal; it's a slow transition from sleep to celebration. We serve up our brunch plates daily till 4 PM, pairing them with fresh pour-overs or iced lattes.
              </p>
            </motion.div>

            {/* Premium Textual Showcase (Not standard menu cards) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {BRUNCH_ITEMS.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h4 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.4rem', fontWeight: '600', color: 'var(--text-dark)' }}>
                      {item.name}
                    </h4>
                    <span style={{ fontFamily: 'var(--font-menu)', fontWeight: '600', color: 'var(--highlight)', fontSize: '1rem' }}>
                      {item.price}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(0,0,0,0.6)', lineHeight: '1.6' }}>
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Giant Magazine Cover Style Frame */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              gridColumn: 'span 7',
              position: 'relative',
              padding: '1.5rem',
              border: '1px solid rgba(0, 0, 0, 0.1)',
              backgroundColor: '#FFFFFF',
              boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.08)'
            }}
            className="brunch-right"
          >
            {/* Image Wrap */}
            <div style={{ width: '100%', height: '600px', overflow: 'hidden', position: 'relative' }}>
              <img
                src="/brunch-main.png"
                alt="Turkish Eggs Platter Cilbir"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              
              {/* Graphic Text Overlay */}
              <div
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  color: '#FFFFFF',
                  padding: '4px 10px',
                  fontFamily: 'var(--font-menu)',
                  fontSize: '0.75rem',
                  letterSpacing: '1px',
                  textTransform: 'uppercase'
                }}
              >
                Plate No. 01
              </div>

              {/* Graphic Bottom Text */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  padding: '2.5rem 2rem',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
                  color: '#FFFFFF'
                }}
              >
                <span style={{ fontFamily: 'var(--font-menu)', fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--accent)' }}>
                  Now Serving Daily
                </span>
                <h4 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.8rem', fontWeight: '400', marginTop: '0.4rem' }}>
                  The Authentic Turkish Cilbir
                </h4>
              </div>
            </div>

            {/* Aesthetic Border Detail */}
            <div
              style={{
                position: 'absolute',
                top: '30px',
                left: '30px',
                right: '30px',
                bottom: '30px',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                pointerEvents: 'none'
              }}
            />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 968px) {
          .brunch-left, .brunch-right {
            grid-column: span 12 !important;
          }
          .brunch-right {
            padding: 0.5rem !important;
          }
          .brunch-right div:first-child {
            height: 380px !important;
          }
        }
      `}</style>
    </section>
  );
}
