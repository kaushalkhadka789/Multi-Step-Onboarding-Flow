/**
 * validation.js
 * ─────────────────────────────────────────────────────────────
 * Pure validation functions — no React dependency.
 *
 * APPROACH:
 *   Each step has its own validator that receives the full
 *   formData object and returns { isValid, errors }.
 *   `errors` is a flat object mapping field names to
 *   user-friendly error strings (empty string = no error).
 *
 *   This keeps validation logic out of components and makes
 *   it trivially unit-testable.
 */

import { PASSWORD_RULES } from './constants';

/* ── Helpers ──────────────────────────────────────────────── */

/** Simple email regex — good enough for client-side UX validation */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Calculates password strength on a 0-4 scale.
 * Each rule in PASSWORD_RULES.checks adds 1 point.
 *
 * Returns:
 *   { score: 0-4, level: 'none'|'weak'|'medium'|'strong', label, color }
 *
 * The color string maps directly to Tailwind classes so the
 * UI doesn't need any conditional logic for styling.
 */
export function getPasswordStrength(password) {
  if (!password) {
    return { score: 0, level: 'none', label: '', color: 'bg-gray-200 dark:bg-gray-700' };
  }

  const score = PASSWORD_RULES.checks.reduce(
    (acc, rule) => acc + (rule.regex.test(password) ? 1 : 0),
    0
  );

  if (score <= 1) {
    return { score, level: 'weak', label: 'Weak — add uppercase, numbers & symbols', color: 'bg-red-500' };
  }
  if (score <= 2) {
    return { score, level: 'medium', label: 'Fair — getting there!', color: 'bg-amber-500' };
  }
  if (score <= 3) {
    return { score, level: 'strong', label: 'Strong — looking good!', color: 'bg-emerald-500' };
  }
  return { score, level: 'strong', label: 'Very strong — excellent!', color: 'bg-emerald-500' };
}

/* ── Per-step validators ──────────────────────────────────── */

function validateStepOne(data) {
  const errors = {};

  // Name
  if (!data.name.trim()) {
    errors.name = 'Please enter your full name';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters';
  }

  // Email
  if (!data.email.trim()) {
    errors.email = 'Email address is required';
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Password
  if (!data.password) {
    errors.password = 'Create a password to secure your account';
  } else if (data.password.length < PASSWORD_RULES.minLength) {
    errors.password = `Password must be at least ${PASSWORD_RULES.minLength} characters`;
  } else {
    const strength = getPasswordStrength(data.password);
    if (strength.level === 'weak') {
      errors.password = 'Password is too weak — try adding uppercase letters, numbers, or symbols';
    }
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}

function validateStepTwo(data) {
  const errors = {};

  // Role is required; bio is optional
  if (!data.role) {
    errors.role = 'Please select your role or occupation';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}

function validateStepThree(data) {
  const errors = {};

  if (!data.interests || data.interests.length === 0) {
    errors.interests = 'Pick at least one topic that interests you';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}

/** Step 4 is a read-only summary — always valid */
function validateStepFour() {
  return { isValid: true, errors: {} };
}

/* ── Public API ───────────────────────────────────────────── */

const validators = [validateStepOne, validateStepTwo, validateStepThree, validateStepFour];

/**
 * Validate a specific step.
 * @param {number} stepIndex  0-based step index
 * @param {object} formData   current form state
 * @returns {{ isValid: boolean, errors: Record<string, string> }}
 */
export function validateStep(stepIndex, formData) {
  const validator = validators[stepIndex];
  if (!validator) return { isValid: true, errors: {} };
  return validator(formData);
}
