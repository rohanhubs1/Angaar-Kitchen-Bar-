import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { CHEF_PROFILE, RESTAURANT_TIMELINE, SOURCING_PILLARS } from '../data/story';
import { VIDEOS } from '../data/assets';
import { MediaFrame } from '../components/MediaFrame';
import './StoryPage.css';

export function StoryPage() {
  const { t, pick } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  usePageMeta(t.meta.storyTitle, t.meta.storyDesc);

  return (
    <div className="story-page">
      {/* Editorial Intro */}
      <section className="story-hero">
        <div className="container">
          <span className="eyebrow">{t.storyPage.eyebrow}</span>
          <h1 className="story-hero__title">{t.storyPage.title}</h1>
          <p className="story-hero__sub">{t.storyPage.subtitle}</p>
        </div>
      </section>

      <div className="gold-hairline" />

      {/* Chef Portrait + Pull Quote */}
      <section className="container chef-section">
        <div className="chef-section__portrait">
          <motion.div
            initial={reducedMotion ? false : { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0 }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <MediaFrame
              type="image"
              filename={CHEF_PROFILE.portrait}
              alt={pick(CHEF_PROFILE.name)}
              caption={pick(CHEF_PROFILE.name)}
              aspect="4 / 5"
              cursorType="view"
            />
          </motion.div>
        </div>

        <div className="chef-section__copy">
          <span className="mono-label chef-section__role">{pick(CHEF_PROFILE.role)}</span>
          <h2 className="chef-section__name">{pick(CHEF_PROFILE.name)}</h2>

          <blockquote className="chef-section__quote">{pick(CHEF_PROFILE.pullQuote)}</blockquote>

          <div className="chef-section__bio">
            {pick(CHEF_PROFILE.bio).map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="chef-section__secondary-photo">
            <MediaFrame
              type="image"
              filename={CHEF_PROFILE.kitchenAction}
              alt="Chef at the pass"
              caption="At the coal pass"
              aspect="16 / 10"
              cursorType="view"
            />
          </div>
        </div>
      </section>

      {/* Restaurant Timeline */}
      <section className="timeline-section" aria-labelledby="timeline-heading">
        <div className="container">
          <span className="eyebrow">{t.storyPage.timelineTag}</span>
          <h2 id="timeline-heading" className="timeline-section__title">
            {t.storyPage.timelineTitle}
          </h2>

          <div className="timeline-list">
            {RESTAURANT_TIMELINE.map((item, idx) => (
              <motion.article
                key={item.year}
                className="timeline-item"
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <span className="timeline-item__year">{item.year}</span>
                <div>
                  <h3 className="timeline-item__title">{pick(item.title)}</h3>
                  <p className="timeline-item__text">{pick(item.text)}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Sourcing & Vessels */}
      <section className="container sourcing-section" aria-labelledby="sourcing-heading">
        <span className="eyebrow">{t.storyPage.sourcingTag}</span>
        <h2 id="sourcing-heading" className="sourcing-section__title">
          {t.storyPage.sourcingTitle}
        </h2>

        <div className="sourcing-grid">
          {SOURCING_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.id}
              className="sourcing-card"
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: idx * 0.12 }}
            >
              <MediaFrame
                type="image"
                filename={pillar.image}
                alt={pick(pillar.title)}
                caption={pick(pillar.title)}
                aspect="16 / 11"
                cursorType="view"
              />
              <div className="sourcing-card__body">
                <span className="mono-label sourcing-card__label">{pick(pillar.label)}</span>
                <h3 className="sourcing-card__title">{pick(pillar.title)}</h3>
                <p className="sourcing-card__detail">{pick(pillar.detail)}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Short Kitchen Film */}
      <section className="story-film" aria-labelledby="story-film-heading">
        <div className="container">
          <div className="story-film__head">
            <span className="eyebrow">{t.storyPage.filmTag}</span>
            <h2 id="story-film-heading" className="story-film__title">
              {t.storyPage.filmTitle}
            </h2>
          </div>

          <MediaFrame
            type="video"
            filename={VIDEOS.storyFilm}
            alt="Kitchen craft short film"
            caption={t.storyPage.filmCaption}
            aspect="16 / 9"
            controls
            muted={false}
            cursorType="play"
            variant="ember"
          />
        </div>
      </section>
    </div>
  );
}
