import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Flame, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { IMAGES, VIDEOS } from '../data/assets';
import { MENU_ITEMS } from '../data/menu';
import { getAvailableSlots } from '../services/bookingService';
import { MediaFrame } from '../components/MediaFrame';
import { EmberParticles } from '../components/EmberParticles';
import { MagneticButton } from '../components/MagneticButton';
import { ReviewsWidget } from '../components/ReviewsWidget';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger);

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function TiltSignatureCard({ dish, pick, t }) {
  const cardRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 5.5, ry: px * 5.5 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <article
      ref={cardRef}
      className="sig-card"
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      data-cursor="view"
    >
      {dish.isChefsPick && (
        <span className="sig-card__ribbon">
          <Sparkles size={11} />
          {t.common.chefsPick}
        </span>
      )}

      <div className="sig-card__media">
        <MediaFrame
          type="image"
          filename={dish.image}
          alt={pick(dish.name)}
          caption={pick(dish.name)}
          aspect="4 / 3"
        />

        <div className="sig-card__ingredients-overlay">
          <span className="mono-label sig-card__ing-label">{t.common.ingredients}</span>
          <ul className="sig-card__ing-list">
            {pick(dish.ingredients).map((ing) => (
              <li key={ing}>{ing}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="sig-card__body">
        <div className="sig-card__top">
          <h3 className="sig-card__title">{pick(dish.name)}</h3>
          <span className="sig-card__price">₹{dish.price}</span>
        </div>
        <p className="sig-card__desc">{pick(dish.description)}</p>
      </div>
    </article>
  );
}

export function HomePage() {
  const { t, pick } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  usePageMeta(t.meta.homeTitle, t.meta.homeDesc);

  const storyPinRef = useRef(null);
  const sigSectionRef = useRef(null);
  const sigTrackRef = useRef(null);
  const galleryRef = useRef(null);

  const [activeStoryLine, setActiveStoryLine] = useState(0);
  const [nextSlotText, setNextSlotText] = useState('');
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateSigScrollButtons = () => {
    const el = sigTrackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateSigScrollButtons();
    window.addEventListener('resize', updateSigScrollButtons);
    return () => window.removeEventListener('resize', updateSigScrollButtons);
  }, []);

  const scrollSignatures = (dir) => {
    const el = sigTrackRef.current;
    if (!el) return;
    const step = Math.min(360, el.clientWidth * 0.8);
    el.scrollBy({
      left: dir * step,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const signatureDishes = useMemo(
    () => MENU_ITEMS.filter((item) => item.isSignature),
    []
  );

  // Fetch next available slot for today for the Reservation CTA
  useEffect(() => {
    let mounted = true;
    getAvailableSlots(getTodayISO()).then(({ isClosedDay, slots }) => {
      if (!mounted) return;
      if (isClosedDay) {
        setNextSlotText(t.home.ctaClosedNote);
        return;
      }
      const open = slots.find((s) => s.remaining >= 2);
      setNextSlotText(open ? `${open.label} · ${open.service}` : t.home.ctaClosedNote);
    });
    return () => {
      mounted = false;
    };
  }, [t.home.ctaClosedNote]);

  // GSAP ScrollTrigger animations (pinned story, horizontal signature track, masonry parallax)
  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Pinned Story Section on desktop
      mm.add('(min-width: 960px)', () => {
        if (storyPinRef.current) {
          ScrollTrigger.create({
            trigger: storyPinRef.current,
            start: 'top top',
            end: '+=1600',
            pin: true,
            scrub: 0.4,
            onUpdate: (self) => {
              const idx = Math.min(3, Math.floor(self.progress * 4));
              setActiveStoryLine(idx);
            },
          });

          gsap.fromTo(
            '.story-clip-card',
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              stagger: 0.25,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: storyPinRef.current,
                start: 'top 65%',
                end: '+=1100',
                scrub: 0.6,
              },
            }
          );
        }

        // Subtle staggered entrance for Signature Dishes (no viewport pin clipping)
        if (sigSectionRef.current) {
          gsap.fromTo(
            '.sig-card',
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sigSectionRef.current,
                start: 'top 78%',
                once: true,
              },
            }
          );
        }
      });

      // Parallax on Ambience Gallery columns
      if (galleryRef.current) {
        gsap.to('.ambience-col--offset', {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: galleryRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  const storyPhotos = [
    { file: IMAGES.storyEmbers, label: 'Babul Charcoal Hearth' },
    { file: IMAGES.storySpices, label: 'Morning Stone-Milled Spices' },
    { file: IMAGES.storyPlating, label: 'Copper Deg Service' },
  ];

  const kitchenReels = [
    { file: VIDEOS.reelTandoor, ...t.home.reels[0] },
    { file: VIDEOS.reelTadka, ...t.home.reels[1] },
    { file: VIDEOS.reelCocktail, ...t.home.reels[2] },
    { file: VIDEOS.reelPlating, ...t.home.reels[3] },
  ];

  const ambienceItems = [
    { file: IMAGES.ambienceBar, caption: t.home.ambienceCaptions[0], aspect: '4 / 5', offset: false },
    { file: IMAGES.ambienceTable, caption: t.home.ambienceCaptions[1], aspect: '1 / 1', offset: true },
    { file: IMAGES.ambienceTandoor, caption: t.home.ambienceCaptions[2], aspect: '3 / 4', offset: false },
    { file: IMAGES.ambienceCourtyard, caption: t.home.ambienceCaptions[3], aspect: '4 / 5', offset: true },
    { file: IMAGES.ambienceCocktails, caption: t.home.ambienceCaptions[4], aspect: '1 / 1', offset: false },
    { file: IMAGES.ambienceDetails, caption: t.home.ambienceCaptions[5], aspect: '3 / 4', offset: true },
  ];

  return (
    <div className="home-page">
      {/* 1. HERO */}
      <section className="hero" aria-label="Introduction">
        <div className="hero__media-wrap">
          <MediaFrame
            type="video"
            filename={VIDEOS.heroFlame}
            alt="Open fire cooking at Angaar Kitchen & Bar"
            caption="Open-fire hearth at Angaar"
            aspect={null}
            autoPlay
            loop
            muted
            variant="ember"
            className="hero__video-frame"
          />
          <div className="hero__gradient" aria-hidden="true" />
          <EmberParticles count={18} />
        </div>

        <div className="container">
          <div className="hero__content">
            <motion.span
            className="eyebrow"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {t.home.heroEyebrow}
          </motion.span>

          <h1 className="hero__headline">
            {t.home.heroLines.map((line, i) => (
              <span key={line} className="hero__line-mask">
                <motion.span
                  className={`hero__line ${i === 1 ? 'italic-accent' : ''}`}
                  initial={reducedMotion ? false : { y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.25 + i * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero__sub"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.68 }}
          >
            {t.home.heroSub}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.82 }}
          >
            <MagneticButton>
              <Link to="/reservations" className="btn-primary">
                {t.home.heroCtaPrimary}
              </Link>
            </MagneticButton>
            <Link to="/menu" className="btn-outline">
              <span>{t.home.heroCtaSecondary}</span>
              <ArrowRight size={15} />
            </Link>
          </motion.div>
          </div>
        </div>
      </section>

      {/* MARQUEE TEXT BAND */}
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-band__track">
          <span>{t.home.marquee}</span>
          <span>{t.home.marquee}</span>
          <span>{t.home.marquee}</span>
          <span>{t.home.marquee}</span>
        </div>
      </div>

      {/* 2. PINNED STORY SECTION */}
      <section ref={storyPinRef} className="story-pin" aria-labelledby="home-story-heading">
        <div className="container story-pin__grid">
          <div className="story-pin__copy">
            <span className="eyebrow">{t.home.storyTag}</span>
            <h2 id="home-story-heading" className="story-pin__title">
              {t.home.storyTitle}
            </h2>

            <div className="story-pin__lines">
              {t.home.storyLines.map((line, idx) => (
                <p
                  key={line}
                  className={`story-pin__line ${activeStoryLine === idx ? 'is-highlighted' : ''}`}
                  onMouseEnter={() => setActiveStoryLine(idx)}
                >
                  <span className="story-pin__line-num">0{idx + 1}</span>
                  <span>{line}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="story-pin__visuals">
            {storyPhotos.map((photo, idx) => (
              <div
                key={photo.file}
                className={`story-clip-card story-clip-card--${idx + 1}`}
              >
                <MediaFrame
                  type="image"
                  filename={photo.file}
                  alt={photo.label}
                  caption={photo.label}
                  aspect={idx === 1 ? '4 / 5' : '3 / 4'}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="gold-hairline" />

      {/* 3. SIGNATURE DISHES (HORIZONTAL SCROLLER) */}
      <section ref={sigSectionRef} className="signatures" aria-labelledby="signatures-heading">
        <div className="container signatures__header">
          <div>
            <span className="eyebrow">{t.home.signaturesTag}</span>
            <h2 id="signatures-heading" className="signatures__title">
              {t.home.signaturesTitle}
            </h2>
          </div>
          <div className="signatures__header-right">
            <div className="signatures__controls" role="group" aria-label="Scroll signature dishes">
              <button
                type="button"
                className="sig-arrow-btn"
                onClick={() => scrollSignatures(-1)}
                disabled={!canScrollPrev}
                aria-label="Scroll signature dishes backward"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                className="sig-arrow-btn"
                onClick={() => scrollSignatures(1)}
                disabled={!canScrollNext}
                aria-label="Scroll signature dishes forward"
              >
                <ArrowRight size={16} />
              </button>
            </div>

            <Link to="/menu" className="btn-outline">
              <span>{t.home.signaturesAllLink}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div
          ref={sigTrackRef}
          className="signatures__track"
          onScroll={updateSigScrollButtons}
        >
          {signatureDishes.map((dish) => (
            <TiltSignatureCard key={dish.id} dish={dish} pick={pick} t={t} />
          ))}
        </div>
      </section>

      {/* 4. FROM THE KITCHEN (REEL STRIP) */}
      <section className="kitchen-reels" aria-labelledby="kitchen-reels-heading">
        <div className="container kitchen-reels__head">
          <div>
            <span className="eyebrow">{t.home.kitchenTag}</span>
            <h2 id="kitchen-reels-heading" className="kitchen-reels__title">
              {t.home.kitchenTitle}
            </h2>
          </div>
        </div>

        <div className="kitchen-reels__strip">
          {kitchenReels.map((reel, idx) => (
            <motion.div
              key={reel.file}
              className="reel-card"
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <MediaFrame
                type="video"
                filename={reel.file}
                alt={reel.title}
                caption={reel.title}
                aspect="9 / 14"
                playOnHover
                loop
                muted
                cursorType="play"
                variant="ember"
              >
                <div className="reel-card__meta">
                  <span className="reel-card__title">{reel.title}</span>
                  <span className="reel-card__dur">{reel.duration}</span>
                </div>
              </MediaFrame>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. AMBIENCE MASONRY GALLERY */}
      <section ref={galleryRef} className="ambience" aria-labelledby="ambience-heading">
        <div className="container">
          <div className="ambience__head">
            <span className="eyebrow">{t.home.ambienceTag}</span>
            <h2 id="ambience-heading" className="ambience__title">
              {t.home.ambienceTitle}
            </h2>
            <p className="ambience__sub">{t.home.ambienceSub}</p>
          </div>

          <div className="ambience__masonry">
            {ambienceItems.map((item, idx) => (
              <motion.figure
                key={item.file}
                className={`ambience__item ${item.offset ? 'ambience-col--offset' : ''}`}
                initial={reducedMotion ? false : { opacity: 0, clipPath: 'inset(14% 0% 14% 0%)' }}
                whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: (idx % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <MediaFrame
                  type="image"
                  filename={item.file}
                  alt={item.caption}
                  caption={item.caption}
                  aspect={item.aspect}
                  cursorType="view"
                />
                <figcaption className="ambience__caption">{item.caption}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS PLACEHOLDER WIDGET */}
      <ReviewsWidget />

      {/* 6. RESERVATION CALL TO ACTION */}
      <section className="home-cta" aria-labelledby="home-cta-heading">
        <div className="container home-cta__inner">
          <span className="eyebrow">{t.home.ctaTag}</span>
          <h2 id="home-cta-heading" className="home-cta__title">
            {t.home.ctaTitle}
          </h2>

          <div className="home-cta__slot-box">
            <Flame size={16} className="home-cta__slot-icon" />
            <span className="mono-label">{t.home.ctaNextSlotLabel}:</span>
            <strong className="home-cta__slot-time">{nextSlotText || '7:00 PM · Dinner'}</strong>
          </div>

          <MagneticButton>
            <Link to="/reservations" className="btn-primary home-cta__btn">
              <span>{t.home.ctaButton}</span>
              <ArrowRight size={15} />
            </Link>
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
