import { useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { LanguageProvider } from './context/LanguageContext';
import { EveningProvider, useEvening } from './context/EveningContext';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileFloatingBar } from './components/MobileFloatingBar';
import { PageTransition } from './components/PageTransition';
import { TastingTray } from './components/TastingTray';
import { KeepsakeCardModal } from './components/KeepsakeCardModal';
import { QrTableBar } from './components/QrTableBar';

import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ReservationsPage } from './pages/ReservationsPage';
import { StoryPage } from './pages/StoryPage';
import { EventsPage } from './pages/EventsPage';
import { ContactPage } from './pages/ContactPage';

gsap.registerPlugin(ScrollTrigger);

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const { setActiveTable } = useEvening();
  const reducedMotion = usePrefersReducedMotion();
  const lenisRef = useRef(null);

  // Detect ?table=<number> QR parameter anywhere and open /menu
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tableParam = params.get('table');
    if (tableParam) {
      setActiveTable(tableParam);
      if (location.pathname !== '/menu') {
        navigate('/menu', { replace: true });
      }
    }
  }, [location.pathname, location.search, navigate, setActiveTable]);

  // Initialize Lenis smooth scroll & sync with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    if (window.__angaarScrollLocked) {
      lenis.stop();
    }

    const onScrollLock = (e) => {
      if (e.detail?.locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    window.addEventListener('angaar:scroll-lock', onScrollLock);

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('angaar:scroll-lock', onScrollLock);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Reset scroll (both Lenis and native) & refresh ScrollTrigger after AnimatePresence transition
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    const id1 = setTimeout(() => ScrollTrigger.refresh(), 180);
    const id2 = setTimeout(() => ScrollTrigger.refresh(), 700);
    return () => {
      clearTimeout(id1);
      clearTimeout(id2);
    };
  }, [location.pathname]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Preloader />
      <CustomCursor />
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <HomePage />
                </PageTransition>
              }
            />
            <Route
              path="/menu"
              element={
                <PageTransition>
                  <MenuPage />
                </PageTransition>
              }
            />
            <Route
              path="/reservations"
              element={
                <PageTransition>
                  <ReservationsPage />
                </PageTransition>
              }
            />
            <Route
              path="/story"
              element={
                <PageTransition>
                  <StoryPage />
                </PageTransition>
              }
            />
            <Route
              path="/events"
              element={
                <PageTransition>
                  <EventsPage />
                </PageTransition>
              }
            />
            <Route
              path="/contact"
              element={
                <PageTransition>
                  <ContactPage />
                </PageTransition>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      <TastingTray />
      <KeepsakeCardModal />
      <QrTableBar />
      <MobileFloatingBar />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <EveningProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            <AppShell />
          </BrowserRouter>
        </MotionConfig>
      </EveningProvider>
    </LanguageProvider>
  );
}
