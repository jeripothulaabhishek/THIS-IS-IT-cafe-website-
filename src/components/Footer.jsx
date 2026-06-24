import { useState } from 'react';
import { supabase } from '../utils/supabaseClient';
import { Coffee, Send, MessageSquare, ArrowUp } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const { error } = await supabase.from('leads').insert({ email });
      if (error) throw error;
      
      setSubmitted(true);
      setEmail('');
    } catch (err) {
      console.error('Newsletter subscription failed:', err);
      // Fallback display
      setSubmitted(true);
      setEmail('');
    } finally {
      setLoading(false);
    }
  };

  const trackWhatsAppClick = async () => {
    try {
      await supabase.from('analytics').insert({
        event_type: 'whatsapp_click',
        destination: 'floating_button'
      });
    } catch (e) {
      console.error(e);
    }
    window.open('https://wa.me/917450009494?text=Hi%20This%20Is%20It%20Cafe!%20I%20want%20to%20know%20more%20about%20your%20menu%20and%20offers.', '_blank');
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        backgroundColor: '#111111',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        padding: '5rem 2rem 2.5rem 2rem',
        color: 'rgba(255,255,255,0.6)',
        position: 'relative'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Top Footer: Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr 1fr 1.5fr',
            gap: '4rem',
            paddingBottom: '4rem',
            borderBottom: '1px solid rgba(255,255,255,0.06)'
          }}
          className="footer-grid"
        >
          {/* Brand Info */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.6rem',
                fontWeight: '700',
                color: '#FFFFFF',
                marginBottom: '1.2rem'
              }}
            >
              <Coffee size={24} style={{ color: 'var(--accent)' }} />
              <span>THIS IS IT</span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
              Hyderabad's premier destination combining industrial chic aesthetics, specialty coffee house rituals, and authentic Korean street food culinary excellence.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: '#FFFFFF' }} className="footer-social-link">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: '#FFFFFF' }} className="footer-social-link">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-menu)', color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '1.5px', fontSize: '0.9rem', fontWeight: '700', marginBottom: '1.2rem' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem' }}>
              {['coffee-culture', 'korean-kitchen', 'brunch-club', 'work-chill', 'gatherings', 'menu', 'location'].map(id => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', textTransform: 'capitalize' }}
                    className="footer-link"
                  >
                    {id.replace('-', ' ')}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter (Coffee Club) */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-menu)', color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '1.5px', fontSize: '0.9rem', fontWeight: '700', marginBottom: '1.2rem' }}>
              Join The Coffee Club
            </h4>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.2rem' }}>
              Subscribe to receive updates on micro-batch coffee roasts, Korean culinary popups, and exclusive member discounts.
            </p>
            
            {submitted ? (
              <div style={{ color: 'var(--accent)', fontSize: '0.9rem', fontWeight: '600' }}>
                Welcome to the club! Check your inbox soon.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    padding: '0.8rem 1rem',
                    color: '#FFFFFF',
                    borderRadius: '4px',
                    flexGrow: 1,
                    outline: 'none',
                    fontSize: '0.9rem'
                  }}
                  required
                />
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    backgroundColor: 'var(--accent)',
                    border: 'none',
                    padding: '0.8rem 1.2rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  <Send size={16} style={{ color: 'var(--primary)' }} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '2.5rem', fontSize: '0.85rem' }} className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} This Is It Cafe. All rights reserved.</span>
          <button
            onClick={handleScrollTop}
            style={{
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.85rem'
            }}
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>

      </div>

      {/* Floating Persistent WhatsApp CTA Button */}
      <div
        onClick={trackWhatsAppClick}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          backgroundColor: '#25D366',
          color: '#FFFFFF',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 10px 25px rgba(37, 211, 102, 0.4)',
          zIndex: 999,
          transition: 'transform 0.3s ease'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <MessageSquare size={26} />
      </div>

      <style>{`
        @media (max-width: 968px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .footer-bottom {
            flex-direction: column !important;
            gap: 1.5rem !important;
            text-align: center !important;
          }
        }
        .footer-link:hover {
          color: var(--accent) !important;
        }
      `}</style>
    </footer>
  );
}
