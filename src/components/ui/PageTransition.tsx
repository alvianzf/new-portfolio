import React from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * Wraps <Routes> and owns the location key AnimatePresence needs to fire
 * exit transitions on route change. Plain fade only — no tilt, no 3D.
 *
 * Deliberately NOT mode="wait": that mode holds the old page mounted until
 * its exit animation reports completion before mounting the new one. On a
 * fast route change (e.g. clicking two nav links in quick succession) the
 * exit gets interrupted and framer-motion can fail to fire that completion
 * callback, leaving AnimatePresence waiting forever — the new page mounts
 * but never animates past opacity: 0, i.e. a blank page under a working
 * header. Default mode fades both in/out simultaneously, so there's no
 * handoff to get stuck on.
 */
export default function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
