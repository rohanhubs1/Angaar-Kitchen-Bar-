import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Utensils, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useEvening } from '../context/EveningContext';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { CONTACT_INFO } from '../data/contact';
import { IMAGES } from '../data/assets';
import { MediaFrame } from './MediaFrame';
import { MagneticButton } from './MagneticButton';
import { BrandCrest } from './BrandCrest';
import './Navbar.css';

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const { totalCount, setTrayOpen } = useEvening();
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredPreview, setHoveredPreview] = useState(IMAGES.navPreviewMenu);
  const location = useLocation();

  useEffect(() => {
    setOverlayOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLockBodyScroll(overlayOpen);

  useEffect(() => {
    if (!overlayOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOverlayOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [overlayOpen]);

  const navLinks = [
    { to: '/', label: t.nav.home, num: '01', preview: IMAGES.navPreviewHome },
    { to: '/menu', label: t.nav.menu, num: '02', preview: IMAGES.navPreviewMenu },
    { to: '/story', label: t.nav.story, num: '03', preview: IMAGES.navPreviewStory },
    { to: '/events', label: t.nav.events, num: '04', preview: IMAGES.navPreviewEvents },
    { to: '/contact', label: t.nav.contact, num: '05', preview: IMAGES.navPreviewContact },
  ];

  return (
    <>
      <header className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`}>
        <div className="container site-nav__inner">
          <Link to="/" className="site-nav__brand" aria-label={CONTACT_INFO.brandName}>
            <BrandCrest variant="medallion" size={34} />
            <span className="site-nav__brand-text">
              <span className="site-nav__wordmark">{CONTACT_INFO.shortName}</span>
              <span className="site-nav__city">{t.meta.city}</span>
            </span>
          </Link>

          <nav className="site-nav__links" aria-label="Main navigation">
            {navLinks.slice(1).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `site-nav__link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-nav__actions">
            {totalCount > 0 && (
              <button
                type="button"
                onClick={() => setTrayOpen(true)}
                className="site-nav__evening-btn"
                aria-label={t.menuPage.builder.trayTitle}
              >
                <Utensils size={13} />
                <span className="site-nav__evening-label">{t.menuPage.builder.trayButton}</span>
                <span className="site-nav__evening-count">{totalCount}</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleLang}
              className="site-nav__lang"
              aria-label={lang === 'en' ? 'Switch language to Hindi' : 'Switch language to English'}
            >
              <span className={lang === 'en' ? 'is-active' : ''}>EN</span>
              <span className="site-nav__lang-sep" aria-hidden="true">/</span>
              <span className={lang === 'hi' ? 'is-active' : ''}>हिन्दी</span>
            </button>

            <MagneticButton className="site-nav__reserve-wrap">
              <Link to="/reservations" className="btn-primary site-nav__reserve-btn">
                {t.nav.reserveBtn}
              </Link>
            </MagneticButton>

            <button
              type="button"
              className="site-nav__menu-btn"
              onClick={() => setOverlayOpen(true)}
              aria-label={t.nav.menuOpenLabel}
              aria-expanded={overlayOpen}
            >
              <Menu size={22} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {overlayOpen && (
          <motion.div
            className="nav-overlay"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Full navigation menu"
          >
            <div className="container nav-overlay__top">
              <span className="mono-label nav-overlay__caption">{t.nav.overlayCaption}</span>
              <button
                type="button"
                className="nav-overlay__close"
                onClick={() => setOverlayOpen(false)}
                aria-label={t.nav.menuCloseLabel}
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            <div className="container nav-overlay__grid">
              <nav className="nav-overlay__list" aria-label="Overlay links">
                {navLinks.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + idx * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={item.to}
                      onMouseEnter={() => setHoveredPreview(item.preview)}
                      onFocus={() => setHoveredPreview(item.preview)}
                      className={({ isActive }) => `nav-overlay__item ${isActive ? 'is-active' : ''}`}
                    >
                      <span className="nav-overlay__num">{item.num}</span>
                      <span className="nav-overlay__title">{item.label}</span>
                    </NavLink>
                  </motion.div>
                ))}

                <motion.div
                  className="nav-overlay__cta-row"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.42, duration: 0.45 }}
                >
                  <Link to="/reservations" className="btn-primary">
                    {t.nav.reserveBtn}
                  </Link>
                  <button type="button" onClick={toggleLang} className="btn-outline">
                    {lang === 'en' ? 'हिन्दी में देखें' : 'View in English'}
                  </button>
                </motion.div>
              </nav>

              <div className="nav-overlay__preview" aria-hidden="true">
                <MediaFrame
                  type="image"
                  filename={hoveredPreview}
                  aspect="4 / 5"
                  caption={CONTACT_INFO.brandName}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
