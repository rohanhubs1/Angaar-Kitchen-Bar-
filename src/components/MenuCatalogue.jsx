import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen, Leaf, Printer, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useEvening } from '../context/EveningContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { CATALOGUE_PAGES, MENU_ITEMS, TASTING_MENU } from '../data/menu';
import { MediaFrame } from './MediaFrame';
import { BrandCrest } from './BrandCrest';
import './MenuCatalogue.css';

const pageVariants = {
  enter: (dir) => ({
    opacity: 0,
    rotateY: dir > 0 ? 28 : -28,
    x: dir > 0 ? 60 : -60,
    scale: 0.97,
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    x: 0,
    scale: 1,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    opacity: 0,
    rotateY: dir > 0 ? -24 : 24,
    x: dir > 0 ? -60 : 60,
    scale: 0.97,
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function MenuCatalogue({ onSelectDish, isModalOpen }) {
  const { t, pick } = useLanguage();
  const { setKeepsakeSource } = useEvening();
  const reducedMotion = usePrefersReducedMotion();
  const [pageIdx, setPageIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hoveredDish, setHoveredDish] = useState(null);
  const isDraggingRef = useRef(false);

  const currentPage = CATALOGUE_PAGES[pageIdx];
  const totalPages = CATALOGUE_PAGES.length;

  const pageDishes = useMemo(() => {
    if (currentPage.type !== 'dishes') return [];
    return MENU_ITEMS.filter((item) => currentPage.categories.includes(item.category));
  }, [currentPage]);

  const activePreviewDish = useMemo(() => {
    if (hoveredDish && pageDishes.some((d) => d.id === hoveredDish.id)) {
      return hoveredDish;
    }
    return pageDishes[0] || null;
  }, [hoveredDish, pageDishes]);

  const goToPage = (nextIndex) => {
    if (nextIndex < 0 || nextIndex >= totalPages || nextIndex === pageIdx) return;
    setDirection(nextIndex > pageIdx ? 1 : -1);
    setHoveredDish(null);
    setPageIdx(nextIndex);
  };

  useEffect(() => {
    if (isModalOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') goToPage(pageIdx + 1);
      if (e.key === 'ArrowLeft') goToPage(pageIdx - 1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const handleDishClick = (dish) => {
    if (isDraggingRef.current) return;
    onSelectDish(dish);
  };

  const handleDragEnd = (_, info) => {
    setTimeout(() => {
      isDraggingRef.current = false;
    }, 60);

    if (info.offset.x < -50 || info.velocity.x < -280) {
      goToPage(pageIdx + 1);
    } else if (info.offset.x > 50 || info.velocity.x > 280) {
      goToPage(pageIdx - 1);
    }
  };

  return (
    <section className="catalogue-stage" aria-label="Interactive Tasting Menu Catalogue">
      {/* Compact Chapter Tabs */}
      <div className="catalogue-chapters" role="tablist" aria-label="Catalogue chapters">
        {CATALOGUE_PAGES.map((pg, idx) => (
          <button
            key={pg.id}
            type="button"
            role="tab"
            aria-selected={idx === pageIdx}
            onClick={() => goToPage(idx)}
            className={`catalogue-tab ${idx === pageIdx ? 'is-active' : ''}`}
          >
            <span className="catalogue-tab__num">{pg.folioNumber}</span>
            <span className="catalogue-tab__title">{pick(pg.shortTitle || pg.title)}</span>
          </button>
        ))}
      </div>

      {/* Viewport-Fitted Interactive Leather & Parchment Folio */}
      <div className="folio-book">
        <span className="folio-corner folio-corner--tl" aria-hidden="true" />
        <span className="folio-corner folio-corner--tr" aria-hidden="true" />
        <span className="folio-corner folio-corner--bl" aria-hidden="true" />
        <span className="folio-corner folio-corner--br" aria-hidden="true" />

        {/* Subtle Edge Page-Turn Tap Zones on Desktop */}
        {pageIdx > 0 && (
          <button
            type="button"
            className="folio-edge-turn folio-edge-turn--prev"
            onClick={() => goToPage(pageIdx - 1)}
            aria-label={t.menuPage.catalogue.prevPage}
          >
            <ArrowLeft size={16} />
          </button>
        )}
        {pageIdx < totalPages - 1 && (
          <button
            type="button"
            className="folio-edge-turn folio-edge-turn--next"
            onClick={() => goToPage(pageIdx + 1)}
            aria-label={t.menuPage.catalogue.nextPage}
          >
            <ArrowRight size={16} />
          </button>
        )}

        <div className="folio-spine" aria-hidden="true" />

        <div className="folio-viewport" data-lenis-prevent>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentPage.id}
              custom={direction}
              variants={reducedMotion ? undefined : pageVariants}
              initial={reducedMotion ? false : 'enter'}
              animate="center"
              exit={reducedMotion ? undefined : 'exit'}
              drag={reducedMotion ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragStart={() => {
                isDraggingRef.current = true;
              }}
              onDragEnd={handleDragEnd}
              whileDrag={{ cursor: 'grabbing' }}
              className="folio-spread"
            >
              {/* COVER SPREAD */}
              {currentPage.type === 'cover' && (
                <>
                  <div className="folio-page folio-page--cover-left">
                    <div className="folio-cover-crest">
                      <BrandCrest variant="full" />
                    </div>
                    <span className="mono-label folio-badge">{t.menuPage.catalogue.badge}</span>
                    <h2 className="folio-cover-title">{pick(currentPage.title)}</h2>
                    <p className="folio-cover-sub">{pick(currentPage.subtitle)}</p>

                    <button
                      type="button"
                      className="btn-primary folio-open-btn"
                      onClick={() => goToPage(1)}
                    >
                      <BookOpen size={15} />
                      <span>{t.menuPage.catalogue.openBookBtn}</span>
                    </button>
                  </div>

                  <div className="folio-page folio-page--cover-right">
                    <span className="mono-label folio-toc-heading">
                      {t.menuPage.catalogue.contentsHeading}
                    </span>
                    <ol className="folio-toc-list">
                      {CATALOGUE_PAGES.slice(1).map((pg, idx) => (
                        <li key={pg.id}>
                          <button
                            type="button"
                            className="folio-toc-btn"
                            onClick={() => goToPage(idx + 1)}
                          >
                            <span className="folio-toc-num">{pg.folioNumber}</span>
                            <span className="folio-toc-name">{pick(pg.title)}</span>
                            <span className="folio-toc-dots" aria-hidden="true" />
                            <span className="folio-toc-arrow">→</span>
                          </button>
                        </li>
                      ))}
                    </ol>
                    <p className="folio-hint">{t.menuPage.catalogue.clickHint}</p>
                  </div>
                </>
              )}

              {/* DISH CHAPTER SPREAD */}
              {currentPage.type === 'dishes' && (
                <>
                  <div className="folio-page folio-page--left">
                    <div className="folio-chapter-top">
                      <span className="folio-big-num">{currentPage.folioNumber}</span>
                      <div>
                        <span className="mono-label folio-kicker">
                          {currentPage.categories.map((c) => t.menuPage.categories[c]).join(' · ')}
                        </span>
                        <h2 className="folio-chapter-title">{pick(currentPage.title)}</h2>
                      </div>
                    </div>

                    <p className="folio-epigraph">{pick(currentPage.epigraph)}</p>

                    {activePreviewDish && (
                      <div className="folio-preview-box">
                        <button
                          type="button"
                          className="folio-preview-trigger"
                          onClick={() => handleDishClick(activePreviewDish)}
                          data-cursor="view"
                        >
                          <MediaFrame
                            type="image"
                            filename={activePreviewDish.image}
                            alt={pick(activePreviewDish.name)}
                            caption={pick(activePreviewDish.name)}
                            aspect="16 / 9"
                          />
                          <div className="folio-preview-meta">
                            <span className="folio-preview-name">{pick(activePreviewDish.name)}</span>
                            <span className="folio-preview-craft">{pick(activePreviewDish.fireMethod)}</span>
                          </div>
                        </button>
                      </div>
                    )}

                    <p className="folio-nutrition-note">{t.menuPage.catalogue.nutritionNote}</p>
                  </div>

                  <div className="folio-page folio-page--right">
                    <div className="folio-right-header">
                      <span className="mono-label">{t.menuPage.catalogue.clickHint}</span>
                    </div>

                    <div className="folio-dishes-list">
                      {pageDishes.map((dish, idx) => (
                        <motion.button
                          key={dish.id}
                          type="button"
                          className={`folio-dish-row ${
                            activePreviewDish?.id === dish.id ? 'is-highlighted' : ''
                          }`}
                          onMouseEnter={() => setHoveredDish(dish)}
                          onFocus={() => setHoveredDish(dish)}
                          onClick={() => handleDishClick(dish)}
                          whileHover={reducedMotion ? undefined : { x: 4 }}
                          transition={{ duration: 0.18 }}
                          data-cursor="view"
                        >
                          <div className="folio-dish-row__head">
                            <span className="folio-dish-row__index">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <h3 className="folio-dish-row__name">{pick(dish.name)}</h3>
                            <span className="folio-dish-row__dots" aria-hidden="true" />
                            <span className="folio-dish-row__price">₹{dish.price}</span>
                          </div>

                          <p className="folio-dish-row__desc">{pick(dish.description)}</p>

                          <div className="folio-dish-row__footer">
                            <span className={`folio-diet ${dish.isVeg ? 'is-veg' : 'is-nonveg'}`}>
                              <Leaf size={11} />
                              {dish.isVeg ? t.common.veg : t.common.nonVeg}
                            </span>
                            <span className="folio-kcal">~{dish.calories} kcal</span>
                            {dish.isChefsPick && (
                              <span className="folio-pick">
                                <Sparkles size={11} />
                                {t.common.chefsPick}
                              </span>
                            )}
                            <span className="folio-inspect-pill">
                              {t.menuPage.catalogue.inspectLabel} →
                            </span>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* TASTING MENU SPREAD */}
              {currentPage.type === 'tasting' && (
                <>
                  <div className="folio-page folio-page--left">
                    <div className="folio-chapter-top">
                      <span className="folio-big-num">{currentPage.folioNumber}</span>
                      <div>
                        <span className="mono-label folio-kicker">{t.menuPage.tastingTag}</span>
                        <h2 className="folio-chapter-title">{pick(currentPage.title)}</h2>
                      </div>
                    </div>
                    <p className="folio-epigraph">{pick(currentPage.epigraph)}</p>

                    <div className="folio-tasting-prices">
                      <div className="folio-tasting-price-row">
                        <span>{t.menuPage.tastingPriceLabel}</span>
                        <strong>₹{TASTING_MENU.pricePerGuest}</strong>
                      </div>
                      <div className="folio-tasting-price-row">
                        <span>{t.menuPage.tastingPairingLabel}</span>
                        <strong>+ ₹{TASTING_MENU.pairingPrice}</strong>
                      </div>
                    </div>

                    <div>
                      <button
                        type="button"
                        className="btn-outline"
                        onClick={() => setKeepsakeSource('tasting')}
                      >
                        <Printer size={15} />
                        <span>{t.menuPage.builder.saveKeepsake}</span>
                      </button>
                    </div>

                    <p className="folio-nutrition-note">{t.common.allergyBanner}</p>
                  </div>

                  <div className="folio-page folio-page--right">
                    <div className="folio-tasting-list">
                      {TASTING_MENU.courses.map((course) => (
                        <div key={course.number} className="folio-tasting-item">
                          <span className="folio-tasting-num">{course.number}</span>
                          <div>
                            <span className="mono-label folio-tasting-kicker">
                              {t.menuPage.courseLabel} · {pick(course.title)}
                            </span>
                            <h3 className="folio-tasting-dish">{pick(course.dish)}</h3>
                            <p className="folio-tasting-note">{pick(course.note)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Folio Controls + Swipe Indicator + Page Dots */}
        <div className="folio-controls">
          <button
            type="button"
            className="folio-nav-btn"
            disabled={pageIdx === 0}
            onClick={() => goToPage(pageIdx - 1)}
          >
            <ArrowLeft size={14} />
            <span>{t.menuPage.catalogue.prevPage}</span>
          </button>

          <div className="folio-controls__center">
            <div className="folio-dots" role="tablist" aria-label="Catalogue pages">
              {CATALOGUE_PAGES.map((pg, idx) => (
                <button
                  key={pg.id}
                  type="button"
                  aria-label={`${t.menuPage.catalogue.pageLabel} ${idx + 1}`}
                  aria-selected={idx === pageIdx}
                  onClick={() => goToPage(idx)}
                  className={`folio-dot ${idx === pageIdx ? 'is-active' : ''}`}
                />
              ))}
            </div>
            <span className="mono-label folio-swipe-hint">
              {t.menuPage.catalogue.pageLabel} {String(pageIdx + 1).padStart(2, '0')}{' '}
              {t.menuPage.catalogue.ofLabel} {String(totalPages).padStart(2, '0')} · {t.menuPage.catalogue.swipeHint}
            </span>
          </div>

          <button
            type="button"
            className="folio-nav-btn"
            disabled={pageIdx === totalPages - 1}
            onClick={() => goToPage(pageIdx + 1)}
          >
            <span>{t.menuPage.catalogue.nextPage}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
