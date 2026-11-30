import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO } from '../data/contact';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { BrandCrest } from './BrandCrest';
import './Preloader.css';

export function Preloader({ onComplete }) {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = reducedMotion ? 350 : 2100;
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, duration);
    return () => clearTimeout(timer);
  }, [reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          role="status"
          aria-label="Loading Angaar Kitchen & Bar"
        >
          <div className="preloader__inner">
            <svg
              className="preloader__flame"
              viewBox="0 0 80 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <motion.path
                d="M40 112 C20 96, 14 72, 26 52 C32 42, 30 30, 38 14 C44 28, 56 36, 58 56 C61 78, 55 98, 40 112 Z"
                stroke="#D9A441"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: reducedMotion ? 0.1 : 1.15, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M40 102 C31 90, 32 76, 40 62 C47 75, 49 88, 40 102 Z"
                stroke="#A8452A"
                strokeWidth="1.4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.95 }}
                transition={{ duration: reducedMotion ? 0.1 : 0.9, delay: 0.35, ease: 'easeOut' }}
              />
            </svg>

            <motion.div
              className="preloader__crest-wrap"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <BrandCrest variant="full" />
            </motion.div>

            <motion.div
              className="preloader__wordmark"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45 }}
            >
              <span className="preloader__sub">{t.preloader.subtitle}</span>
            </motion.div>

            <button
              type="button"
              className="preloader__skip"
              onClick={() => {
                setVisible(false);
                if (onComplete) onComplete();
              }}
            >
              {t.preloader.skip}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
