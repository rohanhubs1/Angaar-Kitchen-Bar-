import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './PageTransition.css';

/**
 * Wraps each route page with a warm espresso panel + gold hairline wipe transition.
 */
export function PageTransition({ children }) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className="page-wrapper">{children}</div>;
  }

  return (
    <div className="page-wrapper">
      <motion.div
        className="page-curtain"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <span className="page-curtain__gold-line" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
