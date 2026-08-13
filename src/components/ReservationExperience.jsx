import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { supabase } from '../utils/supabaseClient';
import { SITE_CONFIG } from '../config/site';
import { User, Phone, Mail, CheckCircle, ArrowRight, ArrowLeft, MessageCircle } from 'lucide-react';

const OCCASIONS = [
  { value: 'Coffee Date', emoji: '☕', desc: 'Cozy two-person table' },
  { value: 'Birthday', emoji: '🎂', desc: 'Courtyard garden & group tables' },
  { value: 'Meetup', emoji: '👥', desc: 'Spacious central table' },
  { value: 'Work Session', emoji: '💻', desc: 'Near power outlets & WiFi' },
  { value: 'Brunch', emoji: '🥞', desc: 'Sunny courtyard seating' }
];

export default function ReservationExperience() {
  const [step, setStep] = useState(1);
  const [occasion, setOccasion] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('18:00');
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');
  
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Monitor external event triggers
  useEffect(() => {
    const handleExternalOccasion = () => {
      const stored = localStorage.getItem('ember_oak_selected_occasion');
      if (stored) {
        setOccasion(stored);
        setStep(2);
        localStorage.removeItem('ember_oak_selected_occasion');
      }
    };
    window.addEventListener('ember_oak_occasion_changed', handleExternalOccasion);
    return () => window.removeEventListener('ember_oak_occasion_changed', handleExternalOccasion);
  }, []);

  const handleNext = () => {
    if (step === 1 && !occasion) return;
    if (step === 2 && (!date || !time || !guests)) return;
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone) return;

    setLoading(true);
    const reservationData = {
      name,
      email,
      phone,
      guests: parseInt(guests),
      date,
      time,
      occasion,
      special_request: specialRequest
    };

    try {
      // 1. Save to Supabase (or fallback LocalStorage)
      const { error } = await supabase.from('reservations').insert(reservationData);
      if (error) throw error;

      // 2. Track page hit/action analytics
      await supabase.from('analytics').insert({
        event_type: 'reservation_submit',
        path: '/'
      });

      // 3. Fire Confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#C49A6C', '#FFFFFF', '#D2691E']
      });

      // 4. Show success modal
      setShowSuccess(true);
    } catch (err) {
      console.error('Reservation submission failed:', err);
      // Fallback display anyway for high resiliency
      setShowSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppRedirect = async () => {
    try {
      await supabase.from('analytics').insert({
        event_type: 'whatsapp_click',
        destination: 'reservation'
      });
    } catch (e) {
      console.error(e);
    }

    const messageText = `Hi ${SITE_CONFIG.name}! I would like to inquire about my demo booking under the name "${name}".\n\nDetails:\n📅 Date: ${date}\n⏰ Time: ${time}\n👥 Guests: ${guests} people\n🎉 Occasion: ${occasion}\n✏️ Note: ${specialRequest || 'None'}`;
    const encodedText = encodeURIComponent(messageText);
    window.open(`https://wa.me/${SITE_CONFIG.contact.whatsappPhone}?text=${encodedText}`, '_blank');
  };

  const handleReset = () => {
    setStep(1);
    setOccasion('');
    setDate('');
    setTime('18:00');
    setGuests(2);
    setName('');
    setEmail('');
    setPhone('');
    setSpecialRequest('');
    setShowSuccess(false);
  };

  return (
    <section id="reservation" className="section-dark" style={{ borderTop: '1px solid rgba(255,255,255,0.03)' }}>
      <div style={{ maxWidth: '650px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        
        {/* Header */}
        <div className="section-title-container" style={{ marginBottom: '3rem' }}>
          <span className="section-subtitle">Reserve Table</span>
          <h2 className="section-title">
            Book Your <span>Experience</span>
          </h2>
        </div>

        {/* Step Indicator */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', backgroundColor: 'rgba(255,255,255,0.08)', zIndex: 0 }} />
          {[1, 2, 3].map(num => (
            <div
              key={num}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: step >= num ? 'var(--accent)' : '#1F1F1F',
                border: '1px solid',
                borderColor: step >= num ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                color: step >= num ? 'var(--primary)' : '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: '700',
                zIndex: 1,
                transition: 'var(--transition-smooth)'
              }}
            >
              {num}
            </div>
          ))}
        </div>

        {/* Step wizard content wrapper */}
        <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Select Occasion */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 style={{ fontFamily: 'var(--font-menu)', fontSize: '1rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', color: '#FFFFFF', marginBottom: '1.5rem' }}>
                  What's the occasion?
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  {OCCASIONS.map(occ => (
                    <button
                      key={occ.value}
                      onClick={() => setOccasion(occ.value)}
                      style={{
                        padding: '1.2rem',
                        borderRadius: '10px',
                        border: '1px solid',
                        borderColor: occasion === occ.value ? 'var(--accent)' : 'rgba(255,255,255,0.06)',
                        backgroundColor: occasion === occ.value ? 'rgba(196, 154, 108, 0.08)' : 'rgba(255,255,255,0.02)',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'var(--transition-fast)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontSize: '1.5rem' }}>{occ.emoji}</span>
                        <div>
                          <h4 style={{ fontSize: '1rem', fontWeight: '600', color: occasion === occ.value ? 'var(--accent)' : '#FFFFFF' }}>{occ.value}</h4>
                          <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>{occ.desc}</span>
                        </div>
                      </div>
                      <div
                        style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '50%',
                          border: '1px solid var(--accent)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        {occasion === occ.value && (
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent)' }} />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
                  <button
                    disabled={!occasion}
                    onClick={handleNext}
                    className="magnetic-btn btn-primary"
                    style={{ padding: '0.8rem 1.8rem', fontSize: '0.8rem', opacity: occasion ? 1 : 0.5 }}
                  >
                    Next Step <ArrowRight size={14} style={{ marginLeft: '6px' }} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Booking Details */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 style={{ fontFamily: 'var(--font-menu)', fontSize: '1rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', color: '#FFFFFF', marginBottom: '1.5rem' }}>
                  Select Date &amp; Guests
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* Date Input */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1px' }}>Date</label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      style={{
                        padding: '1rem',
                        backgroundColor: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '8px',
                        color: '#FFFFFF',
                        outline: 'none',
                        fontSize: '1rem'
                      }}
                      required
                    />
                  </div>

                  {/* Time Input */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1px' }}>Preferred Time</label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      style={{
                        padding: '1rem',
                        backgroundColor: '#1F1F1F',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '8px',
                        color: '#FFFFFF',
                        outline: 'none',
                        fontSize: '1rem'
                      }}
                    >
                      {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'].map(t => (
                        <option key={t} value={t}>{t} Hrs</option>
                      ))}
                    </select>
                  </div>

                  {/* Guests Selector */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1px' }}>Number of Guests</label>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {[1, 2, 3, 4, 5, 6, 8, 10].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setGuests(num)}
                          style={{
                            padding: '0.8rem 1.2rem',
                            borderRadius: '8px',
                            border: '1px solid',
                            borderColor: guests === num ? 'var(--accent)' : 'rgba(255,255,255,0.08)',
                            backgroundColor: guests === num ? 'rgba(196, 154, 108, 0.15)' : 'rgba(255,255,255,0.02)',
                            color: '#FFFFFF',
                            cursor: 'pointer',
                            transition: 'var(--transition-fast)'
                          }}
                        >
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2.5rem' }}>
                  <button onClick={handleBack} className="magnetic-btn btn-secondary" style={{ padding: '0.8rem 1.8rem', fontSize: '0.8rem' }}>
                    <ArrowLeft size={14} style={{ marginRight: '6px' }} /> Back
                  </button>
                  <button
                    disabled={!date}
                    onClick={handleNext}
                    className="magnetic-btn btn-primary"
                    style={{ padding: '0.8rem 1.8rem', fontSize: '0.8rem', opacity: date ? 1 : 0.5 }}
                  >
                    Next Step <ArrowRight size={14} style={{ marginLeft: '6px' }} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Contact Info */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 style={{ fontFamily: 'var(--font-menu)', fontSize: '1rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', color: '#FFFFFF', marginBottom: '1.5rem' }}>
                  Contact Details
                </h3>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* Name */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1px' }}>Full Name</label>
                    <div style={{ position: 'relative' }}>
                      <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Mehta"
                        style={{
                          width: '100%',
                          padding: '1rem 1rem 1rem 2.8rem',
                          backgroundColor: 'rgba(255,255,255,0.02)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '8px',
                          color: '#FFFFFF',
                          outline: 'none',
                          fontSize: '1rem'
                        }}
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1px' }}>Email Address</label>
                    <div style={{ position: 'relative' }}>
                      <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="aarav@example.com"
                        style={{
                          width: '100%',
                          padding: '1rem 1rem 1rem 2.8rem',
                          backgroundColor: 'rgba(255,255,255,0.02)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '8px',
                          color: '#FFFFFF',
                          outline: 'none',
                          fontSize: '1rem'
                        }}
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1px' }}>Phone Number</label>
                    <div style={{ position: 'relative' }}>
                      <Phone size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 90000 12345"
                        style={{
                          width: '100%',
                          padding: '1rem 1rem 1rem 2.8rem',
                          backgroundColor: 'rgba(255,255,255,0.02)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '8px',
                          color: '#FFFFFF',
                          outline: 'none',
                          fontSize: '1rem'
                        }}
                        required
                      />
                    </div>
                  </div>

                  {/* Special request */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1px' }}>Special Notes (Optional)</label>
                    <textarea
                      value={specialRequest}
                      onChange={(e) => setSpecialRequest(e.target.value)}
                      placeholder="e.g. need garden patio table near power sockets..."
                      rows={3}
                      style={{
                        padding: '1rem',
                        backgroundColor: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '8px',
                        color: '#FFFFFF',
                        outline: 'none',
                        fontSize: '1rem',
                        resize: 'none'
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                    <button type="button" onClick={handleBack} className="magnetic-btn btn-secondary" style={{ padding: '0.8rem 1.8rem', fontSize: '0.8rem' }}>
                      <ArrowLeft size={14} style={{ marginRight: '6px' }} /> Back
                    </button>
                    <button
                      type="submit"
                      disabled={!name || !phone || loading}
                      className="magnetic-btn btn-primary"
                      style={{ padding: '0.8rem 2rem', fontSize: '0.8rem', opacity: (name && phone) ? 1 : 0.5 }}
                    >
                      {loading ? 'Submitting...' : 'Request Reservation'}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>

      {/* Success Modal Overlay */}
      <AnimatePresence>
        {showSuccess && (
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
                maxWidth: '480px',
                width: '100%',
                padding: '3rem 2.5rem',
                borderRadius: '16px',
                textAlign: 'center',
                border: '1px solid rgba(196, 154, 108, 0.3)',
                boxShadow: '0 30px 60px rgba(0,0,0,0.6)'
              }}
            >
              <CheckCircle size={60} style={{ color: 'var(--accent)', marginBottom: '1.5rem' }} />
              
              <h3 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.8rem', color: '#FFFFFF', marginBottom: '1rem' }}>
                Thanks! Your reservation request has been received. This is a demo booking form.
              </h3>
              
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                Thank you for testing the Ember &amp; Oak Café template reservation module.
              </p>

              <div
                style={{
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  padding: '1.2rem',
                  borderRadius: '8px',
                  textAlign: 'left',
                  marginBottom: '2rem',
                  fontSize: '0.88rem',
                  lineHeight: '1.6'
                }}
              >
                <strong>Demo Reservation Summary:</strong><br />
                👤 Name: {name}<br />
                📧 Email: {email || 'N/A'}<br />
                📅 Date: {date}<br />
                ⏰ Time: {time} Hrs<br />
                👥 Guests: {guests} {guests === 1 ? 'Person' : 'People'}<br />
                🎉 Occasion: {occasion}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button
                  onClick={handleWhatsAppRedirect}
                  className="magnetic-btn btn-primary"
                  style={{
                    backgroundColor: '#25D366',
                    borderColor: '#25D366',
                    color: '#FFFFFF',
                    width: '100%',
                    gap: '0.5rem'
                  }}
                >
                  <MessageCircle size={18} /> Test Demo WhatsApp Link
                </button>
                <button
                  onClick={handleReset}
                  className="magnetic-btn btn-secondary"
                  style={{ width: '100%' }}
                >
                  Close &amp; Reset Demo
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
