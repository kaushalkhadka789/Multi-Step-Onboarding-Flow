/**
 * StepThree.jsx — Preferences
 * ─────────────────────────────────────────────────────────────
 * Fields: Interest tags (selectable chips), Notification toggles.
 *
 * ANIMATION NOTES:
 *   • Interest chips use whileTap scale + a color transition
 *     when toggling selected state. The Check icon animates
 *     in with scale spring on selection.
 *   • Empty state uses a fade + y-offset transition so it
 *     smoothly disappears once the user selects a tag.
 *   • Toggle switches use motion.div with layout animation
 *     for the sliding thumb — Framer's layout prop makes the
 *     thumb smoothly slide between left and right positions.
 */

import { motion, AnimatePresence } from 'framer-motion';
import { Check, Sparkles, Bell, Mail, Megaphone, Info } from 'lucide-react';
import { INTEREST_TAGS } from '../constants';

export default function StepThree({ formData, onChange, errors }) {
  const toggleInterest = (id) => {
    const current = formData.interests || [];
    const updated = current.includes(id) ? current.filter((i) => i !== id) : [...current, id];
    onChange('interests', updated);
  };

  const toggleNotification = (key) => {
    onChange('notifications', {
      ...formData.notifications,
      [key]: !formData.notifications[key],
    });
  };

  const hasInterests = formData.interests && formData.interests.length > 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 mb-4"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          <Sparkles className="w-8 h-8 text-indigo-500" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your preferences</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Customize your experience</p>
      </div>

      {/* ── Interest tags section ─────────────────────────── */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Topics you're interested in
        </label>

        {/* Empty state — shows when no interests selected */}
        <AnimatePresence>
          {!hasInterests && (
            <motion.div
              className="flex flex-col items-center py-4 mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Sparkles className="w-10 h-10 text-gray-300 dark:text-gray-600 mb-2" />
              <p className="text-sm text-gray-400 dark:text-gray-500">
                Select topics you're interested in
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chip grid */}
        <div className="flex flex-wrap gap-2.5">
          {INTEREST_TAGS.map((tag) => {
            const isSelected = (formData.interests || []).includes(tag.id);

            return (
              <motion.button
                key={tag.id}
                type="button"
                onClick={() => toggleInterest(tag.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium
                  border-2 transition-colors duration-200
                  ${
                    isSelected
                      ? 'bg-indigo-500 border-indigo-500 text-white shadow-md shadow-indigo-500/20'
                      : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-indigo-300 dark:hover:border-indigo-600'
                  }`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                layout
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <span className="text-base">{tag.icon}</span>
                {tag.label}

                {/* Check icon animates in on selection */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.span
                      initial={{ scale: 0, width: 0 }}
                      animate={{ scale: 1, width: 'auto' }}
                      exit={{ scale: 0, width: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                    >
                      <Check className="w-4 h-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        {/* Selected count */}
        <AnimatePresence>
          {hasInterests && (
            <motion.p
              className="mt-3 text-xs text-indigo-500 dark:text-indigo-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {formData.interests.length} topic{formData.interests.length !== 1 ? 's' : ''} selected
            </motion.p>
          )}
        </AnimatePresence>

        {/* Error */}
        <AnimatePresence mode="wait">
          {errors.interests && (
            <motion.p
              className="flex items-center gap-1.5 mt-2 text-sm text-red-500"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <Info className="w-4 h-4 flex-shrink-0" />
              {errors.interests}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* ── Notification toggles ──────────────────────────── */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Notification preferences
        </label>
        <div className="space-y-3">
          <ToggleRow
            icon={<Mail className="w-5 h-5" />}
            label="Email notifications"
            description="Receive updates and digests via email"
            checked={formData.notifications.email}
            onToggle={() => toggleNotification('email')}
          />
          <ToggleRow
            icon={<Bell className="w-5 h-5" />}
            label="Push notifications"
            description="Get notified about important activity"
            checked={formData.notifications.push}
            onToggle={() => toggleNotification('push')}
          />
          <ToggleRow
            icon={<Megaphone className="w-5 h-5" />}
            label="Marketing emails"
            description="Stay updated on new features and offers"
            checked={formData.notifications.marketing}
            onToggle={() => toggleNotification('marketing')}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * ToggleRow — a notification preference with animated toggle switch.
 *
 * The toggle uses Framer Motion's `layout` prop on the thumb:
 * by changing justify-content (via flex class), the thumb
 * auto-animates to its new position with spring physics.
 */
function ToggleRow({ icon, label, description, checked, onToggle }) {
  return (
    <motion.div
      className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-gray-800
        border border-gray-100 dark:border-gray-700/50"
      whileHover={{ y: -1 }}
      transition={{ duration: 0.15 }}
    >
      <div className="flex items-center gap-3">
        <span className="text-gray-400 dark:text-gray-500">{icon}</span>
        <div>
          <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500">{description}</p>
        </div>
      </div>

      {/* Toggle switch */}
      <button
        type="button"
        onClick={onToggle}
        className={`relative w-12 h-7 rounded-full p-1 transition-colors duration-300
          flex items-center
          ${checked ? 'bg-indigo-500 justify-end' : 'bg-gray-200 dark:bg-gray-700 justify-start'}`}
        role="switch"
        aria-checked={checked}
      >
        <motion.div
          className="w-5 h-5 rounded-full bg-white shadow-md"
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </button>
    </motion.div>
  );
}
