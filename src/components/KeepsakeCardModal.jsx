import { useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import { useEvening } from '../context/EveningContext';
import { useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { MENU_CATEGORIES, TASTING_MENU } from '../data/menu';
import { CONTACT_INFO } from '../data/contact';
import { BrandCrest } from './BrandCrest';
import './KeepsakeCardModal.css';

export function KeepsakeCardModal() {
  const {
    keepsakeSource,
    setKeepsakeSource,
    detailedItems,
    estimatedTotal,
    diners,
  } = useEvening();
  const { t, pick } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();

  const isTasting = keepsakeSource === 'tasting' || detailedItems.length === 0;

  const groupedTray = useMemo(() => {
    return MENU_CATEGORIES.map((cat) => ({
      category: cat,
      items: detailedItems.filter((i) => i.category === cat),
    })).filter((g) => g.items.length > 0);
  }, [detailedItems]);

  useLockBodyScroll(Boolean(keepsakeSource));

  useEffect(() => {
    if (!keepsakeSource) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setKeepsakeSource(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [keepsakeSource, setKeepsakeSource]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPng = () => {
    const width = 960;
    const lineItems = isTasting
      ? TASTING_MENU.courses.map((c) => ({
          kicker: `${t.menuPage.courseLabel} ${c.number} · ${pick(c.title)}`,
          title: pick(c.dish),
          right: '',
        }))
      : groupedTray.flatMap((grp) =>
          grp.items.map((item) => ({
            kicker: t.menuPage.categories[grp.category],
            title: `${item.qty}× ${pick(item.name)}`,
            right: `₹${item.price * item.qty}`,
          }))
        );

    const height = Math.max(920, 440 + lineItems.length * 68);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Espresso background
    ctx.fillStyle = '#17110D';
    ctx.fillRect(0, 0, width, height);

    // Subtle warm radial glow
    const grad = ctx.createRadialGradient(width / 2, 160, 20, width / 2, 160, 460);
    grad.addColorStop(0, 'rgba(168, 69, 42, 0.22)');
    grad.addColorStop(1, 'rgba(23, 17, 13, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Double gold border
    ctx.strokeStyle = 'rgba(217, 164, 65, 0.65)';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, width - 72, height - 72);
    ctx.strokeStyle = 'rgba(217, 164, 65, 0.25)';
    ctx.lineWidth = 1;
    ctx.strokeRect(48, 48, width - 96, height - 96);

    // Header
    ctx.textAlign = 'center';
    ctx.fillStyle = '#D9A441';
    ctx.font = '500 15px monospace';
    ctx.fillText(t.menuPage.keepsake.badge, width / 2, 108);

    ctx.fillStyle = '#F3E9D8';
    ctx.font = '500 44px Georgia, serif';
    ctx.fillText(CONTACT_INFO.brandName, width / 2, 164);

    ctx.fillStyle = '#D9A441';
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillText(
      isTasting ? t.menuPage.keepsake.headingTasting : t.menuPage.keepsake.headingTray,
      width / 2,
      204
    );

    // Divider
    ctx.strokeStyle = 'rgba(217, 164, 65, 0.45)';
    ctx.beginPath();
    ctx.moveTo(120, 232);
    ctx.lineTo(width - 120, 232);
    ctx.stroke();

    // Items
    let y = 285;
    lineItems.forEach((row) => {
      ctx.textAlign = 'left';
      ctx.fillStyle = '#D9A441';
      ctx.font = '500 12px monospace';
      ctx.fillText(row.kicker.toUpperCase(), 96, y);

      ctx.fillStyle = '#F3E9D8';
      ctx.font = '500 22px Georgia, serif';
      ctx.fillText(row.title, 96, y + 28);

      if (row.right) {
        ctx.textAlign = 'right';
        ctx.fillStyle = '#D9A441';
        ctx.font = '500 18px monospace';
        ctx.fillText(row.right, width - 96, y + 26);
      }
      y += 66;
    });

    // Footer totals & address
    const footerY = height - 120;
    ctx.strokeStyle = 'rgba(217, 164, 65, 0.35)';
    ctx.beginPath();
    ctx.moveTo(120, footerY - 30);
    ctx.lineTo(width - 120, footerY - 30);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#F3E9D8';
    ctx.font = '500 16px monospace';
    if (isTasting) {
      ctx.fillText(`₹${TASTING_MENU.pricePerGuest} / guest`, width / 2, footerY);
    } else {
      ctx.fillText(
        `Estimated Total: ₹${estimatedTotal} · ${diners} Guests`,
        width / 2,
        footerY
      );
    }

    ctx.fillStyle = '#8C8279';
    ctx.font = '14px sans-serif';
    ctx.fillText(
      `${CONTACT_INFO.address.line1} · ${CONTACT_INFO.city}`,
      width / 2,
      footerY + 34
    );

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'Angaar-Keepsake-Menu.png';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <AnimatePresence>
      {keepsakeSource && (
        <motion.div
          className="keepsake-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setKeepsakeSource(null)}
          role="dialog"
          aria-modal="true"
          aria-label={t.menuPage.keepsake.badge}
        >
          <motion.div
            className="keepsake-shell"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="keepsake-toolbar no-print">
              <button type="button" className="btn-primary" onClick={handlePrint}>
                <Printer size={15} />
                <span>{t.menuPage.keepsake.printBtn}</span>
              </button>
              <button type="button" className="btn-outline" onClick={handleDownloadPng}>
                <Download size={15} />
                <span>{t.menuPage.keepsake.downloadPngBtn}</span>
              </button>
              <button
                type="button"
                className="keepsake-close"
                onClick={() => setKeepsakeSource(null)}
                aria-label={t.menuPage.keepsake.closeBtn}
              >
                <X size={18} />
              </button>
            </div>

            {/* Print-ready Gold-on-Espresso Card */}
            <article id="keepsake-print-card" className="keepsake-card" data-lenis-prevent>
              <div className="keepsake-card__border">
                <header className="keepsake-card__head">
                  <BrandCrest variant="medallion" size={58} />
                  <span className="mono-label keepsake-card__badge">
                    {t.menuPage.keepsake.badge}
                  </span>
                  <h2 className="keepsake-card__brand">{CONTACT_INFO.brandName}</h2>
                  <p className="keepsake-card__heading">
                    {isTasting
                      ? t.menuPage.keepsake.headingTasting
                      : t.menuPage.keepsake.headingTray}
                  </p>
                  <p className="keepsake-card__sub">{t.menuPage.keepsake.subNote}</p>
                </header>

                <div className="keepsake-card__divider" />

                {isTasting ? (
                  <div className="keepsake-card__courses">
                    {TASTING_MENU.courses.map((course) => (
                      <div key={course.number} className="keepsake-row">
                        <div>
                          <span className="mono-label keepsake-row__kicker">
                            {t.menuPage.courseLabel} {course.number} · {pick(course.title)}
                          </span>
                          <h3 className="keepsake-row__title">{pick(course.dish)}</h3>
                          <p className="keepsake-row__note">{pick(course.note)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="keepsake-card__courses">
                    {groupedTray.map((grp) => (
                      <div key={grp.category} className="keepsake-group">
                        <span className="mono-label keepsake-group__label">
                          {t.menuPage.categories[grp.category]}
                        </span>
                        {grp.items.map((item) => (
                          <div key={item.id} className="keepsake-item-line">
                            <span>
                              {item.qty}× {pick(item.name)}
                            </span>
                            <span className="keepsake-item-line__price">
                              ₹{item.price * item.qty}
                            </span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                <footer className="keepsake-card__foot">
                  <div className="keepsake-card__totals">
                    {isTasting ? (
                      <span>
                        ₹{TASTING_MENU.pricePerGuest} · {t.menuPage.tastingPriceLabel}
                      </span>
                    ) : (
                      <span>
                        {t.menuPage.builder.totalLabel}: ₹{estimatedTotal} · {diners}{' '}
                        {t.reservePage.guestsSuffix}
                      </span>
                    )}
                  </div>
                  <p className="keepsake-card__disclaimer">
                    {t.menuPage.builder.allergenDisclaimer}
                  </p>
                  <p className="keepsake-card__addr">
                    {CONTACT_INFO.address.line1} · {CONTACT_INFO.city}
                  </p>
                </footer>
              </div>
            </article>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
