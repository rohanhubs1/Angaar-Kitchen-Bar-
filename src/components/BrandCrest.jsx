import fullCrestPng from '../assets/images/angaar-crest-full.png';
import medallionCrestPng from '../assets/images/angaar-crest-medallion.png';
import './BrandCrest.css';

/**
 * Renders the Angaar Kitchen & Bar gold crest logo with true transparent background:
 * - variant="full": Full crest + ESTD. 2026 + ANGAAR KITCHEN & BAR wordmark (watermark & box cropped/keyed out)
 * - variant="medallion": Centered circular flame-arch medallion only
 */
export function BrandCrest({ variant = 'medallion', size = 40, className = '' }) {
  if (variant === 'full') {
    return (
      <div className={`brand-crest brand-crest--full ${className}`}>
        <img
          src={fullCrestPng}
          alt="Angaar Kitchen & Bar crest"
          className="brand-crest__img-full"
          loading="eager"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <span
      className={`brand-crest brand-crest--medallion ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img
        src={medallionCrestPng}
        alt=""
        className="brand-crest__img-medallion"
        loading="eager"
        decoding="async"
      />
    </span>
  );
}
