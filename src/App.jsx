import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';

// Import Home components
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CoffeeCulture from './components/CoffeeCulture';
import KoreanKitchen from './components/KoreanKitchen';
import BrunchClub from './components/BrunchClub';
import WorkChill from './components/WorkChill';
import TrendingMenu from './components/TrendingMenu';
import InteractiveMenu from './components/InteractiveMenu';
import CommunityGallery from './components/CommunityGallery';
import Reviews from './components/Reviews';
import EventsGatherings from './components/EventsGatherings';
import ReservationExperience from './components/ReservationExperience';
import Location from './components/Location';
import Footer from './components/Footer';
import ExitIntentPopup from './components/ExitIntentPopup';

// Import Pages
import AdminDashboard from './pages/AdminDashboard';
import SeoLandingPage from './pages/SeoLandingPage';

// Helper component to handle hash scrolling across pages
function HashScrollHandler() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // Delay slightly to let the page render or mount completely
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 150);
        return () => clearTimeout(timer);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, pathname]);

  return null;
}

// Main Home Page wrapper
function HomeView() {
  return (
    <>
      <Navbar />
      <Hero />
      <CoffeeCulture />
      <KoreanKitchen />
      <BrunchClub />
      <WorkChill />
      <TrendingMenu />
      <InteractiveMenu />
      <CommunityGallery />
      <Reviews />
      <EventsGatherings />
      <ReservationExperience />
      <Location />
      <Footer />
      <ExitIntentPopup />
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Router>
      <HashScrollHandler />
      {loading ? (
        <Loader onComplete={() => setLoading(false)} />
      ) : (
        <Routes>
          {/* Main Landing Route */}
          <Route path="/" element={<HomeView />} />

          {/* Admin Dashboard */}
          <Route path="/admin" element={<AdminDashboard />} />

          {/* SEO Pages */}
          <Route path="/best-korean-food-hyderabad" element={<SeoLandingPage />} />
          <Route path="/best-brunch-cafe-hyderabad" element={<SeoLandingPage />} />
          <Route path="/coffee-shop-sainikpuri" element={<SeoLandingPage />} />
          <Route path="/date-cafe-hyderabad" element={<SeoLandingPage />} />
          <Route path="/cafe-for-meetups-hyderabad" element={<SeoLandingPage />} />
          <Route path="/work-friendly-cafe-hyderabad" element={<SeoLandingPage />} />

          {/* Fallback Catch All */}
          <Route path="*" element={<HomeView />} />
        </Routes>
      )}
    </Router>
  );
}
