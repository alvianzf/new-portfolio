import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * Wraps <Routes> and fades each new page in on route change. Deliberately
 * fade-IN only, no exit animation and no AnimatePresence.
 *
 * Earlier versions used AnimatePresence + an exit animation, keyed first on
 * location.pathname then on location.key. Both reliably broke under rapid
 * back/forward navigation (reproduced on production via Playwright,
 * 10-15/15 runs): AnimatePresence tracks "exiting" children via an
 * onExitComplete callback to know when it's safe to remove them from the
 * DOM, and under rapid/interrupted transitions that callback can fail to
 * fire. The old pages then never get removed — they pile up as stacked,
 * opacity: 0 copies in <main>, pushing the real (visible) page tens of
 * thousands of pixels down the document. Since navigation lands scrolled
 * to the top, the user sees a blank page under a working header and would
 * have to scroll an absurd distance to find real content.
 *
 * Without AnimatePresence/exit, React unmounts the old page synchronously
 * the normal way — there's no mid-exit state to get stuck in.
 */
export default function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      key={location.key}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}
