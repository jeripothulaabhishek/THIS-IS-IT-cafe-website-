import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SITE_CONFIG } from '../config/site';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const SEO_CONTENT = {
  '/gourmet-dining-hyderabad': {
    title: 'Gourmet Dining in Hyderabad | Ember & Oak Café',
    h1: 'Artisanal Kitchen & Modern Dining in Banjara Hills',
    subtitle: 'From creamy black truffle fettuccine to crisp smoked chicken sandwiches, experience fresh seasonal plates in a warm atmosphere.',
    image: '/dining-hero.png',
    points: [
      'Handcrafted fettuccine tossed in rich black truffle oil & aged parmesan',
      'Smoky chicken sandwiches with paprika aioli on toasted brioche',
      'Mediterranean grain bowls loaded with farro, olives & tahini drizzle',
      'A cozy indoor and outdoor courtyard setting in Banjara Hills'
    ],
    ctaText: 'Explore Dining Specials'
  },
  '/best-brunch-cafe-hyderabad': {
    title: 'Best Brunch Cafe in Hyderabad | Ember & Oak Café',
    h1: 'The Ultimate Weekend Brunch Experience',
    subtitle: 'Savor avocado sourdough toast, fresh berry pancakes, and herb cheese omelettes crafted daily till 4 PM.',
    image: '/brunch-main.png',
    points: [
      'Freshly smashed Hass avocado sourdough toast with poached eggs',
      'Fluffy triple-stacked buttermilk pancakes with maple syrup',
      'A wide selection of single-origin pour-overs and iced lattes',
      'Comfortable seating under the courtyard greenery for slow morning chats'
    ],
    ctaText: 'View Brunch Menu'
  },
  '/specialty-coffee-hyderabad': {
    title: 'Specialty Coffee Shop in Hyderabad | Ember & Oak Café',
    h1: 'Ethically Sourced. Expertly Roasted.',
    subtitle: 'Taste the difference of 100% Arabica beans sourced from single-origin estates, roasted in-house in small batches.',
    image: '/coffee-hero.png',
    points: [
      'Precision 9bar espresso extractions for smooth lattes & cappuccinos',
      '18-hour cold steeped single-origin Ethiopian cold brews',
      'Manual pour-over brewing bars led by passionate baristas',
      'Whole bean roasts available for your home setup'
    ],
    ctaText: 'Reserve Brewing Experience'
  },
  '/date-cafe-hyderabad': {
    title: 'Romantic Date Cafe in Hyderabad | Ember & Oak Café',
    h1: 'Perfect Ambiance For Cozy Date Nights',
    subtitle: 'Sneak away to Banjara Hills’ peaceful garden patio café, complete with warm lighting, lo-fi beats, and comfortable seating.',
    image: '/garden-hero.png',
    points: [
      'Candle-lit garden patio tables surrounded by lush greenery',
      'Shared artisanal pasta, fresh panini boards, and dessert platters',
      'Ember Signature Smoked Lattes and Basque Cheesecake specials',
      'An intimate, peaceful setting in the heart of Banjara Hills'
    ],
    ctaText: 'Reserve Cozy Table'
  },
  '/cafe-for-meetups-hyderabad': {
    title: 'Best Cafe for Meetups in Hyderabad | Ember & Oak Café',
    h1: 'Host Your Next Gathering or Meetup',
    subtitle: 'Spacious layouts, modular seating arrangements, and customized group packages make us the perfect host for celebrations.',
    image: '/garden-hero.png',
    points: [
      'Dedicated group booking zones in our indoor lounge and outdoor patio',
      'Custom catering setups for birthdays, anniversaries, or reunions',
      'High-speed WiFi and power access for workshops & discussions',
      'Attentive staff catering to large parties with seamless service'
    ],
    ctaText: 'Plan a Gathering'
  },
  '/work-friendly-cafe-hyderabad': {
    title: 'Work-Friendly Cafe in Banjara Hills Hyderabad | Ember & Oak Café',
    h1: 'Your Local Co-Working Sanctuary',
    subtitle: 'Boost your productivity with gigabit fiber internet, charging sockets under tables, ergonomic seating, and low-fi music.',
    image: '/coffee-hero.png',
    points: [
      'Lightning-fast Gigabit Fiber WiFi with coverage across all zones',
      'Dedicated power outlets situated under almost every table',
      'A quiet, sun-lit industrial space designed for long work sessions',
      'Premium specialty caffeine to fuel your creative projects'
    ],
    ctaText: 'Book Work Session Table'
  }
};

export default function SeoLandingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const pageData = SEO_CONTENT[location.pathname];

  // Set page title dynamically
  useEffect(() => {
    if (pageData) {
      document.title = pageData.title;
      window.scrollTo(0, 0);
    }
  }, [location.pathname, pageData]);

  if (!pageData) {
    return (
      <div style={{ backgroundColor: '#121212', color: '#FFF', height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <h2>Page Not Found</h2>
        <button onClick={() => navigate('/')} className="magnetic-btn btn-primary" style={{ marginTop: '1rem' }}>Go Home</button>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#121212', color: '#FFFFFF', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero Banner */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '60vh',
          backgroundImage: `url(${pageData.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center'
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 0 }} />
        
        <div style={{ zIndex: 1, maxWidth: '800px', padding: '0 20px', marginTop: '60px' }}>
          <span style={{ fontFamily: 'var(--font-menu)', color: 'var(--accent)', fontSize: '0.8rem', letterSpacing: '4px', textTransform: 'uppercase', display: 'block', marginBottom: '1rem' }}>
            Exclusive Banjara Hills Destination
          </span>
          <h1 style={{ fontFamily: 'var(--font-headings)', fontSize: 'clamp(2.2rem, 5vw, 4.2rem)', lineHeight: '1.2', fontWeight: '700' }}>
            {pageData.h1}
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', marginTop: '1rem', lineHeight: '1.6' }}>
            {pageData.subtitle}
          </p>
        </div>
      </div>

      {/* Main Details Section */}
      <section className="section-dark" style={{ padding: '6rem 2rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'center' }} className="seo-grid">
            
            {/* Value Points */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-headings)', fontSize: '2rem', fontStyle: 'italic', color: 'var(--accent)', marginBottom: '1.5rem' }}>
                Why {SITE_CONFIG.name}?
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', marginBottom: '2rem' }}>
                We believe in creating more than just menus. We create spaces for connection, productivity, and culinary discovery. Here is what makes our Banjara Hills venue stand out:
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                {pageData.points.map((point, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={20} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ fontSize: '1rem', color: '#FFFFFF', lineHeight: '1.5' }}>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Conversion card */}
            <div
              className="glass-panel"
              style={{
                padding: '2.5rem',
                borderRadius: '16px',
                border: '1px solid rgba(196,154,108,0.2)',
                textAlign: 'center'
              }}
            >
              <h4 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.6rem', color: '#FFFFFF', marginBottom: '1rem' }}>
                Secure Your Spot
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.6', marginBottom: '2rem' }}>
                Avoid wait times during busy peak hours. Reserve a table through our digital assistant in 3 simple steps.
              </p>
              
              <button
                onClick={() => navigate('/#reservation')}
                className="magnetic-btn btn-primary"
                style={{ width: '100%', display: 'flex', gap: '0.5rem', justifyContent: 'center', alignItems: 'center' }}
              >
                {pageData.ctaText} <ArrowRight size={16} />
              </button>
            </div>

          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .seo-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </div>
  );
}
