/**
 * OnboardingFlow.jsx — Wizard Orchestrator
 * ─────────────────────────────────────────────────────────────
 * This is the brain of the onboarding wizard. It manages:
 *   • Current step and navigation direction (for animations)
 *   • Form data state (centralized, passed down as props)
 *   • Validation gating (validates before moving forward)
 *   • sessionStorage persistence (survives page refresh)
 *   • Submission simulation (setTimeout mock)
 *
 * ANIMATION ARCHITECTURE:
 *   The key trick for direction-aware transitions is tracking
 *   `direction` (+1 or -1) alongside `currentStep`. When
 *   rendering a step inside AnimatePresence, the enter/exit
 *   x-offset is multiplied by `direction`, so:
 *     • Moving forward  → new step slides in from the right
 *     • Moving backward → new step slides in from the left
 *
 *   AnimatePresence's `mode="wait"` ensures the exiting step
 *   finishes before the entering one starts, preventing
 *   layout jumps.
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { STEPS, DEFAULT_FORM_DATA } from '../constants';
import { validateStep } from '../validation';
import StepIndicator from './StepIndicator';
import StepOne from './StepOne';
import StepTwo from './StepTwo';
import StepThree from './StepThree';
import StepFour from './StepFour';
import SuccessScreen from './SuccessScreen';

const STORAGE_KEY = 'onboarding_progress';

/* ── Step transition variants (direction-aware) ───────────── */
const stepVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
  }),
};

export default function OnboardingFlow() {
  // ── State ────────────────────────────────────────────────
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [formData, setFormData] = useState(DEFAULT_FORM_DATA);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasAttemptedNext, setHasAttemptedNext] = useState(false);

  // ── Restore from sessionStorage on mount ─────────────────
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setFormData(parsed.formData || DEFAULT_FORM_DATA);
        setCurrentStep(parsed.currentStep || 0);
        setCompletedSteps(new Set(parsed.completedSteps || []));
      }
    } catch {
      // Silently fail — fresh start if storage is corrupted
    }
  }, []);

  // ── Persist to sessionStorage on changes ─────────────────
  useEffect(() => {
    // Don't persist the submitted state — let the user start fresh
    if (isSubmitted) return;
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          formData,
          currentStep,
          completedSteps: [...completedSteps],
        })
      );
    } catch {
      // Storage full or unavailable — no-op
    }
  }, [formData, currentStep, completedSteps, isSubmitted]);

  // ── Form field change handler ────────────────────────────
  const handleChange = useCallback((field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear the specific field error when user starts typing
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  // ── Real-time validation (runs when user has attempted to proceed) ──
  useEffect(() => {
    if (hasAttemptedNext) {
      const result = validateStep(currentStep, formData);
      setErrors(result.errors);
    }
  }, [formData, currentStep, hasAttemptedNext]);

  // ── Navigation ───────────────────────────────────────────
  const handleNext = () => {
    setHasAttemptedNext(true);
    const result = validateStep(currentStep, formData);
    setErrors(result.errors);

    if (!result.isValid) return;

    // Mark current step as completed
    setCompletedSteps((prev) => new Set([...prev, currentStep]));
    setDirection(1);
    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    setHasAttemptedNext(false);
    setErrors({});
  };

  const handleBack = () => {
    setDirection(-1);
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    setHasAttemptedNext(false);
    setErrors({});
  };

  const handleStepClick = (index) => {
    if (index === currentStep) return;
    // Only allow jumping to completed steps
    if (!completedSteps.has(index)) return;
    setDirection(index > currentStep ? 1 : -1);
    setCurrentStep(index);
    setHasAttemptedNext(false);
    setErrors({});
  };

  const handleEditStep = (index) => {
    setDirection(-1);
    setCurrentStep(index);
    setHasAttemptedNext(false);
    setErrors({});
  };

  // ── Submit (simulated async) ─────────────────────────────
  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate an API call with a 1.5 second delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    // Clear persisted data since we're done
    sessionStorage.removeItem(STORAGE_KEY);
  };

  // ── Reset (after success screen) ─────────────────────────
  const handleReset = () => {
    setFormData(DEFAULT_FORM_DATA);
    setCurrentStep(0);
    setDirection(1);
    setCompletedSteps(new Set());
    setErrors({});
    setIsSubmitted(false);
    setHasAttemptedNext(false);
  };

  // ── Check if current step is valid (for button state) ────
  const currentValidation = validateStep(currentStep, formData);
  const isCurrentStepValid = currentValidation.isValid;

  // ── Render the active step component ─────────────────────
  const renderStep = () => {
    const stepProps = { formData, onChange: handleChange, errors };

    switch (currentStep) {
      case 0:
        return <StepOne {...stepProps} />;
      case 1:
        return <StepTwo {...stepProps} />;
      case 2:
        return <StepThree {...stepProps} />;
      case 3:
        return (
          <StepFour
            formData={formData}
            onEditStep={handleEditStep}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        );
      default:
        return null;
    }
  };

  // ── Success screen (replaces the wizard) ─────────────────
  if (isSubmitted) {
    return (
      <div className="w-full max-w-lg mx-auto">
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-gray-200/50 dark:shadow-black/30 border border-gray-100 dark:border-gray-800 p-8 md:p-10">
          <SuccessScreen onReset={handleReset} />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* ── Step indicator ──────────────────────────────────── */}
      <StepIndicator
        currentStep={currentStep}
        completedSteps={completedSteps}
        onStepClick={handleStepClick}
      />

      {/* ── Card container ──────────────────────────────────── */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-gray-200/50 dark:shadow-black/30 border border-gray-100 dark:border-gray-800 p-8 md:p-10 overflow-hidden">
        {/* Animated step content */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>

        {/* ── Navigation buttons (hidden on step 4 which has its own submit) ── */}
        {currentStep < STEPS.length - 1 && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100 dark:border-gray-800">
            {/* Back button */}
            {currentStep > 0 ? (
              <motion.button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-medium
                  text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800
                  hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </motion.button>
            ) : (
              <div /> /* Spacer to keep Next button right-aligned */
            )}

            {/* Next button — disabled until step is valid */}
            <motion.button
              type="button"
              onClick={handleNext}
              disabled={hasAttemptedNext && !isCurrentStepValid}
              className={`inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-semibold
                text-white transition-all duration-200
                ${
                  hasAttemptedNext && !isCurrentStepValid
                    ? 'bg-indigo-300 dark:bg-indigo-800 cursor-not-allowed opacity-60'
                    : 'bg-indigo-500 hover:bg-indigo-600 shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30'
                }`}
              whileHover={!(hasAttemptedNext && !isCurrentStepValid) ? { scale: 1.02 } : {}}
              whileTap={!(hasAttemptedNext && !isCurrentStepValid) ? { scale: 0.98 } : {}}
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
}
