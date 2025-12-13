/**
 * StepIndicator.jsx
 * ─────────────────────────────────────────────────────────────
 * Persistent progress bar at the top of the onboarding wizard.
 *
 * DESKTOP (md+):
 *   Horizontal stepper with numbered circles, labels,
 *   and an animated connecting progress line.
 *
 * MOBILE (<md):
 *   Simplified dot indicator with the current step label.
 *
 * ANIMATION APPROACH:
 *   The progress "fill" bar is a motion.div whose width is
 *   driven by `currentStep / (totalSteps - 1) * 100%`.
 *   Framer Motion's `layout` transition makes the width
 *   change feel smooth and springy.
 *
 *   Completed-step circles get a check icon that animates
 *   in with scale + opacity.
 */

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { STEPS } from '../constants';

export default function StepIndicator({ currentStep, completedSteps, onStepClick }) {
  const totalSteps = STEPS.length;

  return (
    <div className="w-full mb-8">
      {/* ── Desktop stepper (hidden on mobile) ──────────── */}
      <div className="hidden md:block">
        <div className="relative flex items-center justify-between">
          {/* Background track */}
          <div className="absolute top-5 left-[40px] right-[40px] h-[3px] bg-gray-200 dark:bg-gray-700 rounded-full" />

          {/* Animated fill — width is a percentage of the track */}
          <motion.div
            className="absolute top-5 left-[40px] h-[3px] bg-indigo-500 rounded-full origin-left"
            initial={false}
            animate={{
              width: `calc(${(currentStep / (totalSteps - 1)) * 100}% - ${
                currentStep === totalSteps - 1 ? 80 : 80 * (1 - currentStep / (totalSteps - 1))
              }px)`,
            }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          />

          {STEPS.map((step, index) => {
            const isCompleted = completedSteps.has(index);
            const isCurrent = index === currentStep;
            const isClickable = isCompleted || isCurrent;
            const StepIcon = step.icon;

            return (
              <button
                key={step.id}
                onClick={() => isClickable && onStepClick(index)}
                disabled={!isClickable}
                className={`relative z-10 flex flex-col items-center gap-2 group
                  ${isClickable ? 'cursor-pointer' : 'cursor-default'}`}
              >
                {/* Circle */}
                <motion.div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
                    border-2 transition-colors duration-300
                    ${
                      isCompleted
                        ? 'bg-indigo-500 border-indigo-500 text-white'
                        : isCurrent
                          ? 'bg-white dark:bg-gray-800 border-indigo-500 text-indigo-500'
                          : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500'
                    }`}
                  whileHover={isClickable ? { scale: 1.1 } : {}}
                  whileTap={isClickable ? { scale: 0.95 } : {}}
                >
                  {isCompleted ? (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    >
                      <Check className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <StepIcon className="w-5 h-5" />
                  )}
                </motion.div>

                {/* Label */}
                <span
                  className={`text-xs font-medium transition-colors duration-300 whitespace-nowrap
                    ${
                      isCurrent
                        ? 'text-indigo-600 dark:text-indigo-400'
                        : isCompleted
                          ? 'text-gray-700 dark:text-gray-300'
                          : 'text-gray-400 dark:text-gray-500'
                    }`}
                >
                  {step.title}
                </span>

                {/* Current step pulse ring */}
                {isCurrent && (
                  <motion.div
                    className="absolute top-0 w-10 h-10 rounded-full border-2 border-indigo-400"
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Mobile stepper (visible only on small screens) ── */}
      <div className="md:hidden">
        <div className="flex items-center justify-center gap-2 mb-2">
          {STEPS.map((_, index) => {
            const isCompleted = completedSteps.has(index);
            const isCurrent = index === currentStep;

            return (
              <button
                key={index}
                onClick={() => (isCompleted || isCurrent) && onStepClick(index)}
                disabled={!isCompleted && !isCurrent}
              >
                <motion.div
                  className={`rounded-full transition-colors duration-300
                    ${
                      isCurrent
                        ? 'w-8 h-2 bg-indigo-500'
                        : isCompleted
                          ? 'w-2 h-2 bg-indigo-500'
                          : 'w-2 h-2 bg-gray-300 dark:bg-gray-600'
                    }`}
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            );
          })}
        </div>
        <p className="text-center text-sm font-medium text-gray-600 dark:text-gray-400">
          Step {currentStep + 1} of {totalSteps} —{' '}
          <span className="text-indigo-600 dark:text-indigo-400">{STEPS[currentStep].title}</span>
        </p>
      </div>
    </div>
  );
}
