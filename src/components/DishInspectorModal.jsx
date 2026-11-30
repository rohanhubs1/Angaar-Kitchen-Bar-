import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Flame,
  Leaf,
  Scale,
  Sparkles,
  UtensilsCrossed,
  WheatOff,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useEvening } from '../context/EveningContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { MENU_ITEMS } from '../data/menu';
import { MediaFrame } from './MediaFrame';
import './DishInspectorModal.css';

export function DishInspectorModal({ dish, onClose, onSelectDish }) {
  const { t, pick } = useLanguage();
  const { trayItems, addDish, setTrayOpen } = useEvening();
  const reducedMotion = usePrefersReducedMotion();
  const [justAdded, setJustAdded] = useState(false);

  const trayEntry = useMemo(
    () => (dish ? trayItems.find((item) => item.id === dish.id) : null),
    [dish, trayItems]
  );

  useEffect(() => {
    setJustAdded(false);
  }, [dish?.id]);

  const currentIdx = useMemo(
    () => (dish ? MENU_ITEMS.findIndex((item) => item.id === dish.id) : -1),
    [dish]
  );

  const prevDish =
    currentIdx >= 0
      ? MENU_ITEMS[(currentIdx - 1 + MENU_ITEMS.length) % MENU_ITEMS.length]
      : null;
  const nextDish =
    currentIdx >= 0 ? MENU_ITEMS[(currentIdx + 1) % MENU_ITEMS.length] : null;

  const pairedDish = useMemo(
    () => (dish?.pairingId ? MENU_ITEMS.find((item) => item.id === dish.pairingId) : null),
    [dish]
  );

  useLockBodyScroll(Boolean(dish));

  useEffect(() => {
    if (!dish) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prevDish) onSelectDish(prevDish);
      if (e.key === 'ArrowRight' && nextDish) onSelectDish(nextDish);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [dish, onClose, onSelectDish, prevDish, nextDish]);

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          className="inspector-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspector-dish-title"
        >
          <motion.div
            className="inspector-modal"
            initial={reducedMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="inspector-close"
              onClick={onClose}
              aria-label={t.common.close}
            >
              <X size={20} />
            </button>

            <div className="inspector-scroll-body" data-lenis-prevent>
              <AnimatePresence mode="wait">
                <motion.div
                  key={dish.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? false : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="inspector-grid"
                >
                {/* Left Column: Dish Visual + Dietary Strip */}
                <div className="inspector-media-col">
                  <motion.div
                    initial={
                      reducedMotion ? false : { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.6 }
                    }
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <MediaFrame
                      type="image"
                      filename={dish.image}
                      alt={pick(dish.name)}
                      caption={pick(dish.name)}
                      aspect="4 / 5"
                      variant="ember"
                    />
                  </motion.div>

                  <div className="inspector-badges">
                    <span className={`diet-badge ${dish.isVeg ? 'is-veg' : 'is-nonveg'}`}>
                      <Leaf size={12} />
                      {dish.isVeg ? t.common.veg : t.common.nonVeg}
                    </span>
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

                {/* Right Column: Full Culinary Breakdown */}
                <div className="inspector-body">
                  <div className="inspector-top">
                    <span className="mono-label inspector-cat">
                      {t.menuPage.categories[dish.category]}
                    </span>
                    <span className="inspector-price">₹{dish.price}</span>
                  </div>

                  <h2 id="inspector-dish-title" className="inspector-title">
                    {pick(dish.name)}
                  </h2>

                  <p className="inspector-desc">{pick(dish.description)}</p>
                  {dish.storyNote && (
                    <p className="inspector-story">{pick(dish.storyNote)}</p>
                  )}

                  {/* Add to My Evening CTA */}
                  <div className="inspector-evening-row">
                    <button
                      type="button"
                      className="btn-primary inspector-add-btn"
                      onClick={() => {
                        addDish(dish.id);
                        setJustAdded(true);
                      }}
                    >
                      {justAdded ? <Check size={15} /> : null}
                      <span>{t.menuPage.builder.addToEvening}</span>
                    </button>

                    {trayEntry && (
                      <button
                        type="button"
                        className="inspector-tray-pill"
                        onClick={() => {
                          onClose();
                          setTrayOpen(true);
                        }}
                      >
                        {t.menuPage.builder.inEveningCount}: {trayEntry.qty}
                      </button>
                    )}
                  </div>

                  {/* Nutrition, Portion, Fire & Spice Metrics */}
                  <div className="inspector-metrics">
                    <div className="inspector-metric-card">
                      <span className="mono-label inspector-metric-label">
                        <Flame size={12} /> {t.menuPage.catalogue.caloriesLabel}
                      </span>
                      <strong className="inspector-metric-val">
                        ~{dish.calories} {t.menuPage.catalogue.kcalUnit}
                      </strong>
                    </div>

                    <div className="inspector-metric-card">
                      <span className="mono-label inspector-metric-label">
                        <Scale size={12} /> {t.menuPage.catalogue.portionLabel}
                      </span>
                      <strong className="inspector-metric-val">{pick(dish.servingSize)}</strong>
                    </div>

                    <div className="inspector-metric-card">
                      <span className="mono-label inspector-metric-label">
                        <UtensilsCrossed size={12} /> {t.menuPage.catalogue.fireLabel}
                      </span>
                      <strong className="inspector-metric-val">{pick(dish.fireMethod)}</strong>
                    </div>

                    <div className="inspector-metric-card">
                      <span className="mono-label inspector-metric-label">
                        {t.menuPage.catalogue.spiceLabel}
                      </span>
                      <div className="spice-meter" aria-label={`Spice level ${dish.spiceLevel} of 5`}>
                        {[1, 2, 3, 4, 5].map((lvl) => (
                          <span
                            key={lvl}
                            className={`spice-pip ${lvl <= dish.spiceLevel ? 'is-lit' : ''}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Ingredients Staggered Chips */}
                  <div className="inspector-section">
                    <h3 className="mono-label inspector-label">{t.common.ingredients}</h3>
                    <div className="inspector-chips">
                      {pick(dish.ingredients).map((ing, idx) => (
                        <motion.span
                          key={ing}
                          className="inspector-chip"
                          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: 0.06 + idx * 0.04 }}
                        >
                          {ing}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Clickable Pairing Suggestion */}
                  {pairedDish && (
                    <div className="inspector-section">
                      <h3 className="mono-label inspector-label">
                        {t.menuPage.catalogue.pairingLabel}
                      </h3>
                      <button
                        type="button"
                        className="inspector-pairing-btn"
                        onClick={() => onSelectDish(pairedDish)}
                      >
                        <div>
                          <span className="inspector-pairing-name">{pick(pairedDish.name)}</span>
                          <span className="inspector-pairing-meta">
                            {t.menuPage.categories[pairedDish.category]} · ₹{pairedDish.price}
                          </span>
                        </div>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  )}

                  {/* Allergens & Notes */}
                  <div className="inspector-footer-notes">
                    <div>
                      <span className="mono-label inspector-label">{t.common.allergens}: </span>
                      <span className="inspector-allergen-val">{pick(dish.allergens)}</span>
                    </div>
                    <p className="inspector-note-small">{t.common.allergyBanner}</p>
                    <p className="inspector-note-muted">{t.menuPage.catalogue.nutritionNote}</p>
                  </div>
                </div>
              </motion.div>
              </AnimatePresence>
            </div>

            {/* Dish-to-Dish Stepper */}
            <div className="inspector-stepper">
              <button
                type="button"
                className="inspector-step-btn"
                onClick={() => prevDish && onSelectDish(prevDish)}
              >
                <ArrowLeft size={14} />
                <span>{t.menuPage.catalogue.prevDish}</span>
              </button>
              <span className="mono-label inspector-step-count">
                {String(currentIdx + 1).padStart(2, '0')} / {String(MENU_ITEMS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="inspector-step-btn"
                onClick={() => nextDish && onSelectDish(nextDish)}
              >
                <span>{t.menuPage.catalogue.nextDish}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
