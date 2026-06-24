import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Check } from 'lucide-react';
import { supabase } from '../utils/supabaseClient';

export default function ExitIntentPopup() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Check session storage to avoid annoying repeat popups in the same browser session
    const hasSeenPopup = sessionStorage.getItem('this_is_it_seen_exit_popup');
    
    if (!hasSeenPopup) {
      const handleMouseLeave = (e) => {
        // e.clientY < 50 indicates cursor moved above the viewport/towards browser chrome
        if (e.clientY < 50) {
          setShow(true);
          sessionStorage.setItem('this_is_it_seen_exit_popup', 'true');
          document.removeEventListener('mouseleave', handleMouseLeave);
        }
      };

      document.addEventListener('mouseleave', handleMouseLeave);
      return () => document.removeEventListener('mouseleave', handleMouseLeave);
    }
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const { error } = await supabase.from('leads').insert({ email });
      if (error) throw error;
      
      setSubscribed(true);
    } catch (err) {
      console.error('Exit intent email submission failed:', err);
      // Fallback
      setSubscribed(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText('COFFEE10');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '20px'
          }}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="glass-panel"
            style={{
              maxWidth: '460px',
              width: '100%',
              padding: '3rem 2.5rem',
              borderRadius: '16px',
              textAlign: 'center',
              border: '1px solid rgba(196, 154, 108, 0.3)',
              boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
              position: 'relative'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setShow(false)}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'none',
                border: 'none',
                color: '#FFFFFF',
                opacity: 0.6,
                cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>

            <span
              style={{
                fontFamily: 'var(--font-menu)',
                color: 'var(--accent)',
                fontSize: '0.75rem',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                fontWeight: '600',
                display: 'block',
                marginBottom: '1rem'
              }}
            >
              Before You Go
            </span>

            <h3
              style={{
                fontFamily: 'var(--font-headings)',
                fontSize: '2rem',
                color: '#FFFFFF',
                marginBottom: '1rem',
                lineHeight: '1.2'
              }}
            >
              Join The <br />
              <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>Coffee Club</span>
            </h3>

            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', marginBottom: '2rem' }}>
              Subscribe your email today and unlock a **10% discount voucher** valid on your next gourmet brunch, specialty coffee, or Korean wings!
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  backgroundColor: 'rgba(196, 154, 108, 0.08)',
                  border: '1px dashed var(--accent)',
                  padding: '1.5rem',
                  borderRadius: '8px'
                }}
              >
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '0.5rem' }}>
                  Use this promo code at checkout:
                </span>
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-menu)', fontSize: '1.5rem', fontWeight: '700', color: '#FFFFFF', letterSpacing: '1px' }}>
                    COFFEE10
                  </span>
                  <button
                    onClick={handleCopyCode}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--accent)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.85rem'
                    }}
                  >
                    {copied ? <Check size={16} style={{ color: '#25D366' }} /> : 'Copy'}
                  </button>
                </div>
              </motion.div>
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
                    justifyContent: 'center'
                  }}
                >
                  <Send size={16} style={{ color: 'var(--primary)' }} />
                </button>
              </form>
            )}

            <button
              onClick={() => setShow(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.4)',
                fontSize: '0.8rem',
                marginTop: '1.5rem',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              No thanks, I'll pay full price
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
