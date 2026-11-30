import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Flame,
  Leaf,
  Sparkles,
  WheatOff,
  AlertCircle,
  BookOpen,
  ListFilter,
  Printer,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useEvening } from '../context/EveningContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { MENU_CATEGORIES, MENU_ITEMS, TASTING_MENU } from '../data/menu';
import { MediaFrame } from '../components/MediaFrame';
import { MenuCatalogue } from '../components/MenuCatalogue';
import { DishInspectorModal } from '../components/DishInspectorModal';
import './MenuPage.css';

export function MenuPage() {
  const { t, pick } = useLanguage();
  const { setKeepsakeSource } = useEvening();
  const reducedMotion = usePrefersReducedMotion();
  usePageMeta(t.meta.menuTitle, t.meta.menuDesc);

  const [viewMode, setViewMode] = useState('catalogue'); // 'catalogue' | 'index'
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedDish, setSelectedDish] = useState(null);

  const filterOptions = [
    { key: 'all', label: t.menuPage.filters.all },
    { key: 'veg', label: t.menuPage.filters.veg },
    { key: 'nonVeg', label: t.menuPage.filters.nonVeg },
    { key: 'spicy', label: t.menuPage.filters.spicy },
    { key: 'chefsPick', label: t.menuPage.filters.chefsPick },
    { key: 'glutenAware', label: t.menuPage.filters.glutenAware },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (activeFilter === 'veg') return item.isVeg;
      if (activeFilter === 'nonVeg') return !item.isVeg;
      if (activeFilter === 'spicy') return item.isSpicy;
      if (activeFilter === 'chefsPick') return item.isChefsPick;
      if (activeFilter === 'glutenAware') return item.isGlutenAware;
      return true;
    });
  }, [activeFilter]);

  const scrollToCategory = (cat) => {
    const el = document.getElementById(`cat-${cat}`);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: y, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="menu-page">
      {/* Editorial Header */}
      <section className={`menu-hero ${viewMode === 'catalogue' ? 'menu-hero--compact' : ''}`}>
        <div className="container">
          <div className="menu-hero__top-row">
            <div>
              {viewMode === 'index' && <span className="eyebrow">{t.menuPage.eyebrow}</span>}
              <h1 className="menu-hero__title">{t.menuPage.title}</h1>
              {viewMode === 'index' && <p className="menu-hero__sub">{t.menuPage.subtitle}</p>}
            </div>

            {/* Mode Switcher: Interactive Catalogue vs Filtered Index */}
            <div className="menu-hero__right-controls">
              <div className="menu-mode-switch" role="tablist" aria-label="Menu display mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'catalogue'}
                  onClick={() => setViewMode('catalogue')}
                  className={`menu-mode-btn ${viewMode === 'catalogue' ? 'is-active' : ''}`}
                >
                  <BookOpen size={15} />
                  <span>{t.menuPage.viewModes.catalogue}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'index'}
                  onClick={() => setViewMode('index')}
                  className={`menu-mode-btn ${viewMode === 'index' ? 'is-active' : ''}`}
                >
                  <ListFilter size={15} />
                  <span>{t.menuPage.viewModes.index}</span>
                </button>
              </div>
            </div>
          </div>

          {viewMode === 'index' && (
            <div className="menu-allergy-banner" role="note">
              <AlertCircle size={16} />
              <span>{t.common.allergyBanner}</span>
            </div>
          )}

          {/* Filter Pills (shown in Index mode) */}
          {viewMode === 'index' && (
            <div className="menu-filters" role="group" aria-label="Dietary and highlight filters">
              {filterOptions.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActiveFilter(f.key)}
                  className={`menu-filter-btn ${activeFilter === f.key ? 'is-active' : ''}`}
                  aria-pressed={activeFilter === f.key}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="gold-hairline" />

      {viewMode === 'catalogue' ? (
        <div className="container">
          <MenuCatalogue
            onSelectDish={setSelectedDish}
            isModalOpen={Boolean(selectedDish)}
          />
        </div>
      ) : (
        <>
          {/* Printed Menu Grid with Sticky Category Rail */}
          <section className="container menu-layout">
            <aside className="menu-rail" aria-label="Menu categories">
              <nav className="menu-rail__sticky">
                {MENU_CATEGORIES.map((cat, idx) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => scrollToCategory(cat)}
                    className="menu-rail__item"
                  >
                    <span className="menu-rail__num">0{idx + 1}</span>
                    <span>{t.menuPage.categories[cat]}</span>
                  </button>
                ))}
              </nav>
            </aside>

            <div className="menu-content">
              {filteredItems.length === 0 ? (
                <div className="menu-empty">
                  <p>{t.menuPage.emptyFilter}</p>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setActiveFilter('all')}
                  >
                    {t.menuPage.resetFilters}
                  </button>
                </div>
              ) : (
                MENU_CATEGORIES.map((cat) => {
                  const catItems = filteredItems.filter((item) => item.category === cat);
                  if (catItems.length === 0) return null;

                  return (
                    <section key={cat} id={`cat-${cat}`} className="menu-category">
                      <div className="menu-category__head">
                        <h2 className="menu-category__title">{t.menuPage.categories[cat]}</h2>
                        <span className="menu-category__count">
                          {String(catItems.length).padStart(2, '0')}
                        </span>
                      </div>

                      <motion.div layout className="menu-items-list">
                        <AnimatePresence mode="popLayout">
                          {catItems.map((dish) => (
                            <motion.article
                              key={dish.id}
                              layout={!reducedMotion}
                              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                              transition={{ duration: 0.3 }}
                              className="menu-dish"
                            >
                              <button
                                type="button"
                                className="menu-dish__trigger"
                                onClick={() => setSelectedDish(dish)}
                                data-cursor="view"
                              >
                                <div className="menu-dish__thumb">
                                  <MediaFrame
                                    type="image"
                                    filename={dish.image}
                                    alt={pick(dish.name)}
                                    aspect="1 / 1"
                                    compact
                                  />
                                </div>

                                <div className="menu-dish__info">
                                  <div className="menu-dish__row">
                                    <h3 className="menu-dish__name">{pick(dish.name)}</h3>
                                    <span className="menu-dish__dots" aria-hidden="true" />
                                    <span className="menu-dish__price">₹{dish.price}</span>
                                  </div>

                                  <p className="menu-dish__desc">{pick(dish.description)}</p>

                                  <div className="menu-dish__badges">
                                    <span
                                      className={`diet-badge ${dish.isVeg ? 'is-veg' : 'is-nonveg'}`}
                                    >
                                      <Leaf size={12} />
                                      {dish.isVeg ? t.common.veg : t.common.nonVeg}
                                    </span>
                                    <span className="diet-badge">~{dish.calories} kcal</span>
                                    {dish.isSpicy && (
                                      <span className="diet-badge is-spicy">
                                        <Flame size={12} />
                                        {t.common.spicy}
                                      </span>
                                    )}
                                    {dish.isChefsPick && (
                                      <span className="diet-badge is-pick">
                                        <Sparkles size={12} />
                                        {t.common.chefsPick}
                                      </span>
                                    )}
                                    {dish.isGlutenAware && (
                                      <span className="diet-badge">
                                        <WheatOff size={12} />
                                        {t.common.glutenAware}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </button>
                            </motion.article>
                          ))}
                        </AnimatePresence>
                      </motion.div>
                    </section>
                  );
                })
              )}
            </div>
          </section>

          {/* Tasting Menu Section */}
          <section className="tasting-section" aria-labelledby="tasting-heading">
            <div className="container">
              <div className="tasting-section__head">
                <div>
                  <span className="eyebrow">{t.menuPage.tastingTag}</span>
                  <h2 id="tasting-heading" className="tasting-section__title">
                    {t.menuPage.tastingTitle}
                  </h2>
                  <p className="tasting-section__sub">{t.menuPage.tastingSub}</p>
                </div>

                <div className="tasting-section__pricing">
                  <div className="tasting-price-box">
                    <span className="mono-label">{t.menuPage.tastingPriceLabel}</span>
                    <strong>₹{TASTING_MENU.pricePerGuest}</strong>
                  </div>
                  <div className="tasting-price-box">
                    <span className="mono-label">{t.menuPage.tastingPairingLabel}</span>
                    <strong>+ ₹{TASTING_MENU.pairingPrice}</strong>
                  </div>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setKeepsakeSource('tasting')}
                  >
                    <Printer size={15} />
                    <span>{t.menuPage.builder.saveKeepsake}</span>
                  </button>
                </div>
              </div>

              <div className="tasting-courses">
                {TASTING_MENU.courses.map((course, idx) => (
                  <motion.article
                    key={course.number}
                    className="tasting-course"
                    initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.55, delay: idx * 0.08 }}
                  >
                    <span className="tasting-course__num">{course.number}</span>
                    <div>
                      <span className="mono-label tasting-course__kicker">
                        {t.menuPage.courseLabel} · {pick(course.title)}
                      </span>
                      <h3 className="tasting-course__dish">{pick(course.dish)}</h3>
                      <p className="tasting-course__note">{pick(course.note)}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Animated Dish Inspector Modal */}
      <DishInspectorModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onSelectDish={setSelectedDish}
      />
    </div>
  );
}
