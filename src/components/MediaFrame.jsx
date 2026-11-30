import { useState, useRef } from 'react';
import { Flame, Film } from 'lucide-react';
import './MediaFrame.css';

// Eagerly map any images or videos placed inside /src/assets/
const imageModules = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});
const videoModules = import.meta.glob('../assets/videos/*.{mp4,webm,mov}', {
  eager: true,
  import: 'default',
});

export function resolveImageSrc(filename) {
  if (!filename) return null;
  const key = `../assets/images/${filename}`;
  return imageModules[key] || null;
}

export function resolveVideoSrc(filename) {
  if (!filename) return null;
  const key = `../assets/videos/${filename}`;
  return videoModules[key] || null;
}

/**
 * Renders either the local asset from /src/assets/{images,videos}/<filename>
 * or a warm, moody espresso placeholder displaying the exact expected filename.
 */
export function MediaFrame({
  type = 'image',
  filename,
  alt = '',
  caption,
  aspect = '4 / 5',
  className = '',
  autoPlay = false,
  loop = true,
  muted = true,
  controls = false,
  playOnHover = false,
  cursorType,
  variant = 'warm',
  compact = false,
  children,
}) {
  const [errored, setErrored] = useState(false);
  const videoRef = useRef(null);

  const src = type === 'video' ? resolveVideoSrc(filename) : resolveImageSrc(filename);
  const showPlaceholder = !src || errored;

  const handleMouseEnter = () => {
    if (playOnHover && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (playOnHover && videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      className={`media-frame media-frame--${variant} ${compact ? 'media-frame--compact' : ''} ${className}`}
      style={aspect ? { aspectRatio: aspect } : undefined}
      data-cursor={cursorType}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {!showPlaceholder && type === 'image' && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="media-frame__media"
          onError={() => setErrored(true)}
        />
      )}

      {!showPlaceholder && type === 'video' && (
        <video
          ref={videoRef}
          src={src}
          autoPlay={autoPlay}
          loop={loop}
          muted={muted}
          controls={controls}
          playsInline
          preload="metadata"
          aria-label={alt}
          className="media-frame__media"
          onError={() => setErrored(true)}
        />
      )}

      {showPlaceholder && (
        <div
          className="media-frame__placeholder"
          role="img"
          aria-label={alt || `Placeholder for ${filename}`}
        >
          <div className="media-frame__glow" aria-hidden="true" />
          <div className="media-frame__grain" aria-hidden="true" />
          <div className="media-frame__placeholder-inner">
            <span className="media-frame__icon" aria-hidden="true">
              {type === 'video' ? <Film size={18} strokeWidth={1.4} /> : <Flame size={18} strokeWidth={1.4} />}
            </span>
            <span className="media-frame__filename">{filename}</span>
            {caption && <span className="media-frame__caption">{caption}</span>}
          </div>
        </div>
      )}

      <div className="media-frame__vignette" aria-hidden="true" />
      {children}
    </div>
  );
}
