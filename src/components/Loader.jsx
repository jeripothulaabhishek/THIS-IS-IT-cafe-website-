import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_STEPS = [
  'Sourcing Specialty Beans...',
  'Perfecting the Roast...',
  'Whipping Korean Fried Chicken...',
  'Brewing the Vibe...',
  'THIS IS IT.'
];

export default function Loader({ onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (stepIndex < LOADING_STEPS.length - 1) {
      const timer = setTimeout(() => {
        setStepIndex(prev => prev + 1);
      }, 900); // speed of text transition
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onComplete, 500); // delay complete trigger for smooth fade-out
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [stepIndex, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loader-container"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: '#121212',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden'
          }}
        >
          {/* Subtle background industrial gear spin */}
          <div
            style={{
              position: 'absolute',
              width: '400px',
              height: '400px',
              border: '1px dashed rgba(196, 154, 108, 0.05)',
              borderRadius: '50%',
              animation: 'spin 40s linear infinite',
              pointerEvents: 'none'
            }}
          />
          
          {/* Coffee steam rings */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ repeat: Infinity, duration: 4 }}
            style={{
              position: 'absolute',
              width: '180px',
              height: '180px',
              border: '2px solid rgba(196, 154, 108, 0.15)',
              borderRadius: '50%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <div style={{ width: '120px', height: '120px', border: '1px solid rgba(196, 154, 108, 0.08)', borderRadius: '50%' }} />
          </motion.div>

          {/* Animating Text */}
          <div style={{ overflow: 'hidden', zIndex: 10, textAlign: 'center', padding: '0 20px' }}>
            <motion.h2
              key={stepIndex}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: stepIndex === LOADING_STEPS.length - 1 ? "'Playfair Display', serif" : "'Montserrat', sans-serif",
                fontSize: stepIndex === LOADING_STEPS.length - 1 ? '3rem' : '1.2rem',
                fontWeight: stepIndex === LOADING_STEPS.length - 1 ? '700' : '400',
                color: stepIndex === LOADING_STEPS.length - 1 ? '#C49A6C' : '#FFFFFF',
                letterSpacing: stepIndex === LOADING_STEPS.length - 1 ? '4px' : '2px',
                textTransform: 'uppercase'
              }}
            >
              {LOADING_STEPS[stepIndex]}
            </motion.h2>
          </div>

          {/* Linear Progress Bar */}
          <div
            style={{
              position: 'absolute',
              bottom: '15%',
              width: '200px',
              height: '2px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '2px',
              overflow: 'hidden'
            }}
          >
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${((stepIndex + 1) / LOADING_STEPS.length) * 100}%` }}
              transition={{ duration: 0.5 }}
              style={{
                height: '100%',
                backgroundColor: '#C49A6C'
              }}
            />
          </div>
          
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
