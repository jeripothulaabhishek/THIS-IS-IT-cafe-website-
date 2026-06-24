import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const SEO_CONTENT = {
  '/best-korean-food-hyderabad': {
    title: 'Best Korean Food in Hyderabad | Authentic Flavors',
    h1: 'Authentic Korean Kitchen in Secunderabad',
    subtitle: 'From shatteringly crisp Gochujang fried chicken to rich bone-broth spicy ramen, experience authentic Korean bites.',
    image: '/korean-hero.png',
    points: [
      'Double-fried crispy wings with genuine imported Korean glazes',
      'Spicy Shin Ramen bowls loaded with Kimchi, egg, and fresh scallions',
      'Freshly steamed Mandu dumplings with sesame soy dipping sauces',
      'A cozy indoor and outdoor setting perfect for evening food adventures'
    ],
    ctaText: 'Explore Korean Specials'
  },
  '/best-brunch-cafe-hyderabad': {
    title: 'Best Brunch Cafe in Hyderabad | Gourmet Weekend Breakfast',
    h1: 'The Ultimate Brunch Club Experience',
    subtitle: 'Savor gourmet Turkish Eggs, pan-caramelized French Toast, and light Belgian waffles crafted daily till 4 PM.',
    image: '/brunch-main.png',
    points: [
      'Gourmet Turkish Cilbir eggs served with artisanal garlic yogurt',
      'Thick-cut Brioche French Toast soaked in rich cinnamon custard',
      'A wide selection of single-origin pour-overs and iced lattes',
      'Comfortable seating under the garden trees for slow morning chats'
    ],
    ctaText: 'View Brunch Menu'
  },
  '/coffee-shop-sainikpuri': {
    title: 'Specialty Coffee Shop in Sainikpuri | Micro-Batch Roasters',
    h1: 'Ethically Sourced. Expertly Roasted.',
    subtitle: 'Taste the difference of 100% Arabica beans sourced from single-origin estates, roasted in-house in small batches.',
    image: '/coffee-hero.png',
    points: [
      'Surgical 9bar espresso extractions for smooth lattes & cappuccinos',
      '18-hour cold steeped single-origin Ethiopian cold brews',
      'Manual V60 and AeroPress brewing bars led by passionate baristas',
      'Takeaway beans freshly ground to order for your home setup'
    ],
    ctaText: 'Reserve Brewing Experience'
  },
  '/date-cafe-hyderabad': {
    title: 'Romantic Date Cafe in Hyderabad | Beautiful Outdoor Ambiance',
    h1: 'Perfect Ambiance For Cozy Date Nights',
    subtitle: 'Sneak away to Sainikpuri’s most peaceful garden café, complete with fairy lights, soft lo-fi beats, and warm lighting.',
    image: '/garden-hero.png',
    points: [
      'Candle-lit garden patio tables separated by lush greenery',
      'Shared artisanal pizzas, pasta boards, and dessert platters',
      'Warm Spanish Iced Lattes and sweet Matcha Tiramisu specials',
      'An intimate, peaceful setting away from the city noise'
    ],
    ctaText: 'Reserve Cozy Table'
  },
  '/cafe-for-meetups-hyderabad': {
    title: 'Best Cafe for Meetups in Hyderabad | Group Bookings',
    h1: 'Host Your Next Gathering or Meetup',
    subtitle: 'Spacious layouts, modular seating arrangements, and customized buffet menus make us the perfect host for celebrations.',
    image: '/garden-hero.png',
    points: [
      'Dedicated group booking zones in our indoor and outdoor patio',
      'Custom catering setups for birthdays, anniversaries, or reunions',
      'Microphone and display support available for workshops & discussions',
      'Friendly staff catering to large parties with seamless service'
    ],
    ctaText: 'Plan a Gathering'
  },
  '/work-friendly-cafe-hyderabad': {
    title: 'Work-Friendly Cafe in Sainikpuri Hyderabad | High-Speed WiFi',
    h1: 'Your Local Co-Working Sanctuary',
    subtitle: 'Boost your productivity with gigabit fiber internet, charging sockets under tables, ergonomic seating, and low-fi music.',
    image: '/coffee-hero.png',
    points: [
      'Lightning-fast Gigabit Fiber WiFi with coverage across all zones',
      'Dedicated power outlets under almost every indoor table',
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
      // Scroll to top on page render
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
            Exclusive Sainikpuri Destination
          </span>
          <h1 style={{ fontFamily: 'var(--font-headings)', fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: '1.2', fontWeight: '700' }}>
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
                Why This Is It Cafe?
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', marginBottom: '2rem' }}>
                We believe in creating more than just menus. We create spaces for connection, productivity, and culinary discovery. Here is what makes our Sainikpuri venue stand out:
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
                Avoid wait times during busy peak hours. Book a reservation through our digital assistant in just 3 simple steps.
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
