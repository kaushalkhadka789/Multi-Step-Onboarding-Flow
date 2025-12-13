/**
 * App.jsx — Root Application Component
 * ─────────────────────────────────────────────────────────────
 * Responsibilities:
 *   • Dark mode toggle (persisted in localStorage)
 *   • Gradient background that adapts to theme
 *   • Centers the OnboardingFlow on the page
 *   • Imports the Inter font via a <link> in index.html
 *     (or we use the CSS @import approach in index.css)
 *
 * DARK MODE APPROACH:
 *   We toggle the `dark` class on the <html> element.
 *   Tailwind's `dark:` variant then takes over, providing
 *   a simple and reliable dark mode without context providers.
 *   The user's preference is stored in localStorage.
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import OnboardingFlow from './components/OnboardingFlow';

export default function App() {
  // Initialize dark mode from localStorage or system preference
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Apply/remove the `dark` class on <html> whenever isDark changes
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50/30 to-gray-50 dark:from-gray-950 dark:via-indigo-950/20 dark:to-gray-950 transition-colors duration-500">
      {/* ── Dark mode toggle ──────────────────────────────── */}
      <div className="fixed top-5 right-5 z-50">
        <motion.button
          onClick={() => setIsDark(!isDark)}
          className="relative p-2.5 rounded-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-md
            border border-gray-200 dark:border-gray-700 shadow-lg shadow-gray-200/30 dark:shadow-black/20
            text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
            transition-colors duration-200"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle dark mode"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="sun"
                initial={{ rotate: -90, opacity: 0, scale: 0 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Sun className="w-5 h-5" />
              </motion.div>
            ) : (
              <motion.div
                key="moon"
                initial={{ rotate: 90, opacity: 0, scale: 0 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Moon className="w-5 h-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* ── Main content ──────────────────────────────────── */}
      <main className="flex items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
        <OnboardingFlow />
      </main>
    </div>
  );
}
