import { useMemo } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './EmberParticles.css';

/**
 * Subtle upward-drifting glowing ember particles for hero & fire sections.
 * Animates only transform and opacity for smooth 60fps performance.
 */
export function EmberParticles({ count = 18 }) {
  const reducedMotion = usePrefersReducedMotion();

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, idx) => {
      const left = ((idx * 37 + 13) % 94) + 3;
      const size = (idx % 3) + 2;
      const duration = 6 + (idx % 5) * 1.8;
      const delay = (idx % 7) * -1.4;
      const drift = ((idx % 2 === 0 ? 1 : -1) * (12 + (idx % 4) * 8));
      return { id: idx, left, size, duration, delay, drift };
    });
  }, [count]);

  if (reducedMotion) return null;

  return (
    <div className="ember-field" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="ember-dot"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--ember-drift': `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
