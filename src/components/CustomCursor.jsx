import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './CustomCursor.css';

export function CustomCursor() {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [mode, setMode] = useState('default'); // 'default' | 'view' | 'play' | 'interactive'
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) return undefined;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return undefined;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target.closest('[data-cursor], a, button');
      if (!target) {
        setMode('default');
        return;
      }
      const cursorType = target.getAttribute('data-cursor');
      if (cursorType === 'view' || cursorType === 'play') {
        setMode(cursorType);
      } else {
        setMode('interactive');
      }
    };

    const handleLeave = () => setVisible(false);
    const handlePointerDown = () => setMode('default');

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion]);

  if (!enabled || !visible) return null;

  const label = mode === 'view' ? t.common.view : mode === 'play' ? t.common.play : '';

  return (
    <div
      className={`custom-cursor custom-cursor--${mode}`}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
      aria-hidden="true"
    >
      <span className="custom-cursor__dot" />
      {label && <span className="custom-cursor__label">{label}</span>}
    </div>
  );
}
