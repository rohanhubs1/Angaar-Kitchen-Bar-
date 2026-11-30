import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookmarkCheck,
  CalendarPlus,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  Trash2,
  Utensils,
  X,
} from 'lucide-react';
import { useEvening } from '../context/EveningContext';
import { useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { MENU_CATEGORIES } from '../data/menu';
import { buildWhatsAppUrl } from '../data/contact';
import './TastingTray.css';

export function TastingTray() {
  const {
    detailedItems,
    totalCount,
    estimatedTotal,
    totalKcal,
    diners,
    setDiners,
    trayOpen,
    setTrayOpen,
    updateQty,
    removeDish,
    clearTray,
    setReservationNote,
    setKeepsakeSource,
    tableNumber,
  } = useEvening();
  const { t, pick } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const navigate = useNavigate();
  const location = useLocation();

  const [showKcal, setShowKcal] = useState(true);
  // Show bottom floating pill only on narrow mobile screens when QR bar isn't blocking;
  // desktop uses the Navbar / Menu header "My Evening" button so it never overlaps the book.
  const showFloatingPill = location.pathname === '/menu';

  const groupedByCourse = useMemo(() => {
    return MENU_CATEGORIES.map((cat) => ({
      category: cat,
      items: detailedItems.filter((item) => item.category === cat),
    })).filter((g) => g.items.length > 0);
  }, [detailedItems]);

  const allergenList = useMemo(() => {
    const set = new Set();
    detailedItems.forEach((item) => {
      const raw = pick(item.allergens);
      if (!raw) return;
      if (/none declared|कोई प्रमुख एलर्जी नहीं/i.test(raw)) return;
      raw.split(',').forEach((part) => {
        const trimmed = part.trim();
        if (trimmed) set.add(trimmed);
      });
    });
    return Array.from(set);
  }, [detailedItems, pick]);

  const perPerson = diners > 0 ? Math.round(estimatedTotal / diners) : estimatedTotal;

  const buildShortlistText = () => {
    const lines = groupedByCourse.flatMap((grp) =>
      grp.items.map((item) => `• ${item.qty}x ${pick(item.name)} (₹${item.price * item.qty})`)
    );
    return [
      `Angaar Evening Shortlist (${diners} ${t.reservePage.guestsSuffix}):`,
      ...lines,
      `Estimated Total: ₹${estimatedTotal} (~₹${perPerson}/person)`,
    ].join('\n');
  };

  const handleSendToReservation = () => {
    setReservationNote(buildShortlistText());
    setTrayOpen(false);
    navigate('/reservations');
  };

  useLockBodyScroll(trayOpen);

  useEffect(() => {
    if (!trayOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setTrayOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [trayOpen, setTrayOpen]);

  const waHref = buildWhatsAppUrl(buildShortlistText());

  if (totalCount === 0 && !trayOpen) return null;

  return (
    <>
      {/* Floating Tray Pill (shown on /menu; accessible from Navbar across all pages) */}
      {showFloatingPill && totalCount > 0 && !trayOpen && (
        <motion.button
          type="button"
          className={`tray-launcher ${tableNumber ? 'has-qr-bar' : ''}`}
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => setTrayOpen(true)}
          aria-label={t.menuPage.builder.trayTitle}
        >
          <Utensils size={15} />
          <span className="tray-launcher__label">{t.menuPage.builder.trayButton}</span>
          <span className="tray-launcher__count">{totalCount}</span>
          <span className="tray-launcher__total">₹{estimatedTotal}</span>
        </motion.button>
      )}

      {/* Slide-Up Tray Drawer */}
      <AnimatePresence>
        {trayOpen && (
          <motion.div
            className="tray-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTrayOpen(false)}
          >
            <motion.aside
              className="tray-drawer"
              initial={reducedMotion ? false : { y: '100%' }}
              animate={{ y: 0 }}
              exit={reducedMotion ? false : { y: '100%' }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={t.menuPage.builder.trayTitle}
            >
              <div className="tray-drawer__head">
                <div>
                  <span className="eyebrow">{t.menuPage.builder.trayTitle}</span>
                  <p className="tray-drawer__sub">{t.menuPage.builder.traySubtitle}</p>
                </div>

                <div className="tray-drawer__head-actions">
                  {totalCount > 0 && (
                    <button type="button" className="tray-clear-btn" onClick={clearTray}>
                      {t.menuPage.builder.clearTray}
                    </button>
                  )}
                  <button
                    type="button"
                    className="tray-close-btn"
                    onClick={() => setTrayOpen(false)}
                    aria-label={t.common.close}
                  >
                    <X size={19} />
                  </button>
                </div>
              </div>

              <div className="tray-drawer__body" data-lenis-prevent>
                {groupedByCourse.length === 0 ? (
                  <p className="tray-empty">{t.menuPage.builder.emptyTray}</p>
                ) : (
                  <>
                    <div className="tray-courses">
                      {groupedByCourse.map((grp) => (
                        <div key={grp.category} className="tray-course-group">
                          <h3 className="mono-label tray-course-group__title">
                            {t.menuPage.categories[grp.category]}
                          </h3>
                          <div className="tray-course-group__list">
                            {grp.items.map((item) => (
                              <div key={item.id} className="tray-item">
                                <div className="tray-item__info">
                                  <strong className="tray-item__name">{pick(item.name)}</strong>
                                  <span className="tray-item__meta">
                                    ₹{item.price * item.qty}
                                    {showKcal && ` · ~${item.calories * item.qty} kcal (approx.)`}
                                  </span>
                                </div>

                                <div className="tray-item__controls">
                                  <button
                                    type="button"
                                    className="tray-qty-btn"
                                    onClick={() => updateQty(item.id, -1)}
                                    aria-label="Decrease quantity"
                                  >
                                    <Minus size={13} />
                                  </button>
                                  <span className="tray-qty-val">{item.qty}</span>
                                  <button
                                    type="button"
                                    className="tray-qty-btn"
                                    onClick={() => updateQty(item.id, 1)}
                                    aria-label="Increase quantity"
                                  >
                                    <Plus size={13} />
                                  </button>
                                  <button
                                    type="button"
                                    className="tray-remove-btn"
                                    onClick={() => removeDish(item.id)}
                                    aria-label={t.menuPage.builder.removeItem}
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Estimates & Diners Counter */}
                    <div className="tray-summary-grid">
                      <div className="tray-summary-box">
                        <span className="mono-label">{t.menuPage.builder.dinersLabel}</span>
                        <div className="tray-diners-ctrl">
                          <button
                            type="button"
                            className="tray-qty-btn"
                            onClick={() => setDiners(Math.max(1, diners - 1))}
                            aria-label="Decrease diners"
                          >
                            <Minus size={13} />
                          </button>
                          <strong>{diners}</strong>
                          <button
                            type="button"
                            className="tray-qty-btn"
                            onClick={() => setDiners(Math.min(16, diners + 1))}
                            aria-label="Increase diners"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>

                      <div className="tray-summary-box">
                        <span className="mono-label">{t.menuPage.builder.totalLabel}</span>
                        <strong className="tray-gold-val">₹{estimatedTotal}</strong>
                      </div>

                      <div className="tray-summary-box">
                        <span className="mono-label">{t.menuPage.builder.perPersonLabel}</span>
                        <strong className="tray-gold-val">₹{perPerson}</strong>
                      </div>
                    </div>

                    {/* Optional Approx kcal Toggle */}
                    <div className="tray-kcal-bar">
                      <label className="tray-kcal-toggle">
                        <input
                          type="checkbox"
                          checked={showKcal}
                          onChange={(e) => setShowKcal(e.target.checked)}
                        />
                        <span>{t.menuPage.builder.kcalToggleLabel}</span>
                      </label>
                      {showKcal && (
                        <span className="tray-kcal-total">
                          {t.menuPage.builder.kcalTotalLabel}: ~{totalKcal} kcal (approx.)
                        </span>
                      )}
                    </div>

                    {/* Allergen Summary */}
                    <div className="tray-allergens">
                      <span className="mono-label tray-allergens__label">
                        <BookmarkCheck size={13} /> {t.menuPage.builder.allergenSummaryLabel}
                      </span>
                      <p className="tray-allergens__list">
                        {allergenList.length > 0
                          ? allergenList.join(' · ')
                          : t.menuPage.builder.noAllergens}
                      </p>
                      <p className="tray-allergens__disclaimer">
                        {t.menuPage.builder.allergenDisclaimer}
                      </p>
                    </div>
                  </>
                )}
              </div>

              {groupedByCourse.length > 0 && (
                <div className="tray-drawer__footer">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={handleSendToReservation}
                  >
                    <CalendarPlus size={15} />
                    <span>{t.menuPage.builder.sendToReservation}</span>
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-clay"
                  >
                    <MessageCircle size={15} />
                    <span>{t.menuPage.builder.shareWhatsapp}</span>
                  </a>

                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => {
                      setTrayOpen(false);
                      setKeepsakeSource('tray');
                    }}
                  >
                    <Printer size={15} />
                    <span>{t.menuPage.builder.saveKeepsake}</span>
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
