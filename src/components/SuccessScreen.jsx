/**
 * SuccessScreen.jsx
 * ─────────────────────────────────────────────────────────────
 * Animated celebration screen shown after successful submission.
 *
 * ANIMATION APPROACH:
 *   1. CHECKMARK DRAW-IN:
 *      Uses an SVG circle + polyline with motion.path.
 *      The `pathLength` property animates from 0 → 1,
 *      creating a "drawing" effect. The circle draws first,
 *      then the check mark appears with a slight delay.
 *
 *   2. CONFETTI BURST:
 *      An array of small colored circles animate outward
 *      from center using random x/y offsets, rotation,
 *      and staggered timing. They scale up then fade out.
 *
 *   3. TEXT FADE-IN:
 *      "Welcome aboard!" and the CTA button fade in with
 *      y-offset after the checkmark completes.
 */

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useMemo } from 'react';

// Generate confetti particle positions once so they're stable across re-renders
function useConfettiParticles(count = 20) {
  return useMemo(() => {
    const colors = [
      'bg-indigo-400', 'bg-pink-400', 'bg-amber-400',
      'bg-emerald-400', 'bg-cyan-400', 'bg-violet-400',
    ];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      color: colors[i % colors.length],
      // Random trajectory — angle determines direction, distance determines how far
      angle: (i / count) * 360 + Math.random() * 30,
      distance: 60 + Math.random() * 80,
      size: 4 + Math.random() * 6,
      delay: Math.random() * 0.3,
    }));
  }, [count]);
}

export default function SuccessScreen({ onReset }) {
  const particles = useConfettiParticles(20);

  return (
    <motion.div
      className="flex flex-col items-center justify-center py-8 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* ── Confetti burst + checkmark container ──────────── */}
      <div className="relative mb-8">
        {/* Confetti particles */}
        {particles.map((p) => {
          const rad = (p.angle * Math.PI) / 180;
          return (
            <motion.div
              key={p.id}
              className={`absolute rounded-full ${p.color}`}
              style={{
                width: p.size,
                height: p.size,
                top: '50%',
                left: '50%',
                marginTop: -p.size / 2,
                marginLeft: -p.size / 2,
              }}
              initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
              animate={{
                x: Math.cos(rad) * p.distance,
                y: Math.sin(rad) * p.distance,
                scale: [0, 1.5, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 0.8,
                delay: 0.5 + p.delay,
                ease: 'easeOut',
              }}
            />
          );
        })}

        {/* Animated checkmark SVG */}
        <motion.div
          className="relative z-10 w-28 h-28 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
        >
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
            {/* Background circle — draws in first */}
            <motion.circle
              cx="28"
              cy="28"
              r="25"
              stroke="currentColor"
              strokeWidth="3"
              className="text-emerald-500"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeInOut' }}
            />
            {/* Check mark — draws in after circle */}
            <motion.polyline
              points="17,29 24,36 39,21"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-emerald-500"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: 0.7, ease: 'easeOut' }}
            />
          </svg>
        </motion.div>

        {/* Glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-emerald-300 dark:border-emerald-500"
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: 1.8, opacity: [0, 0.4, 0] }}
          transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
        />
      </div>

      {/* ── Text content ──────────────────────────────────── */}
      <motion.h2
        className="text-3xl font-bold text-gray-900 dark:text-white mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        Welcome aboard!
      </motion.h2>

      <motion.p
        className="text-gray-500 dark:text-gray-400 mb-8 max-w-xs"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.15, duration: 0.5 }}
      >
        Your account has been created successfully. You're all set to get started!
      </motion.p>

      {/* CTA button */}
      <motion.button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white text-sm
          bg-indigo-500 hover:bg-indigo-600 shadow-lg shadow-indigo-500/25
          hover:shadow-xl hover:shadow-indigo-500/30 transition-all duration-200"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.5 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        Start Exploring
        <ArrowRight className="w-5 h-5" />
      </motion.button>
    </motion.div>
  );
}
