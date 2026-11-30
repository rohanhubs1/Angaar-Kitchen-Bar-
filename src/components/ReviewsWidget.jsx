import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { REVIEWS_CONFIG } from '../data/reviews';
import './ReviewsWidget.css';

/**
 * Editorial press & dining room notes section.
 */
export function ReviewsWidget() {
  const { t, pick } = useLanguage();

  return (
    <section className="reviews-section" aria-labelledby="reviews-heading">
      <div className="container">
        <div className="reviews-section__head">
          <div>
            <span className="eyebrow">{t.home.reviewsTag}</span>
            <h2 id="reviews-heading" className="reviews-section__title">
              {t.home.reviewsTitle}
            </h2>
            <p className="reviews-section__sub">{t.home.reviewsSubtitle}</p>
          </div>

          <div className="reviews-section__meta">
            <a
              href={REVIEWS_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <span>{t.home.reviewsConnectLink}</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="reviews-grid">
          {REVIEWS_CONFIG.editorialNotes.map((item, idx) => (
            <article key={item.id} className="review-note-card">
              <span className="review-note-card__index">0{idx + 1}</span>
              <blockquote className="review-note-card__quote">{pick(item.quote)}</blockquote>
              <div className="review-note-card__footer">
                <strong className="review-note-card__source">{pick(item.source)}</strong>
                <span className="review-note-card__dish">{pick(item.dishRef)}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
