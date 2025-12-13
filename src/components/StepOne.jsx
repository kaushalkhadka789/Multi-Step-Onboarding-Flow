/**
 * StepOne.jsx — Account Basics
 * ─────────────────────────────────────────────────────────────
 * Fields: Full Name, Email, Password (with strength meter).
 *
 * ANIMATION NOTES:
 *   • Each input wrapper is a motion.div with a subtle focus
 *     glow achieved via a CSS ring + Framer scale micro-bump.
 *   • Error messages animate in/out with AnimatePresence so
 *     they don't just flash — they slide down smoothly.
 *   • The password strength bar width animates from 0% → N%
 *     using motion.div's `animate` prop keyed on the score.
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff, Info } from 'lucide-react';
import { getPasswordStrength } from '../validation';

export default function StepOne({ formData, onChange, errors }) {
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(null); // track which field has focus

  const strength = getPasswordStrength(formData.password);

  /**
   * Generic change handler — calls the parent's onChange
   * with the field name and new value.
   */
  const handleChange = (field) => (e) => {
    onChange(field, e.target.value);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 mb-4"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          <User className="w-8 h-8 text-indigo-500" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Create your account</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Let's start with the basics</p>
      </div>

      {/* ── Name field ────────────────────────────────────── */}
      <InputField
        icon={<User className="w-5 h-5" />}
        label="Full Name"
        id="name"
        type="text"
        placeholder="John Doe"
        value={formData.name}
        onChange={handleChange('name')}
        error={errors.name}
        focused={focused === 'name'}
        onFocus={() => setFocused('name')}
        onBlur={() => setFocused(null)}
      />

      {/* ── Email field ───────────────────────────────────── */}
      <InputField
        icon={<Mail className="w-5 h-5" />}
        label="Email Address"
        id="email"
        type="email"
        placeholder="john@example.com"
        value={formData.email}
        onChange={handleChange('email')}
        error={errors.email}
        focused={focused === 'email'}
        onFocus={() => setFocused('email')}
        onBlur={() => setFocused(null)}
      />

      {/* ── Password field + strength meter ───────────────── */}
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          Password
        </label>
        <motion.div
          className={`relative flex items-center rounded-xl border-2 bg-white dark:bg-gray-800
            transition-shadow duration-200
            ${
              errors.password
                ? 'border-red-400 dark:border-red-500'
                : focused === 'password'
                  ? 'border-indigo-500 shadow-[0_0_0_3px_rgba(99,102,241,0.15)]'
                  : 'border-gray-200 dark:border-gray-700'
            }`}
          animate={focused === 'password' ? { scale: 1.01 } : { scale: 1 }}
          transition={{ duration: 0.15 }}
        >
          <span className="pl-3.5 text-gray-400 dark:text-gray-500">
            <Lock className="w-5 h-5" />
          </span>
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Min. 8 characters"
            value={formData.password}
            onChange={handleChange('password')}
            onFocus={() => setFocused('password')}
            onBlur={() => setFocused(null)}
            className="flex-1 px-3 py-3 bg-transparent text-gray-900 dark:text-white placeholder-gray-400
              dark:placeholder-gray-500 outline-none text-sm"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="pr-3.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </motion.div>

        {/* Password strength meter */}
        {formData.password && (
          <motion.div
            className="mt-3"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* 4-segment bar */}
            <div className="flex gap-1.5 mb-1.5">
              {[1, 2, 3, 4].map((segment) => (
                <motion.div
                  key={segment}
                  className={`h-1.5 rounded-full flex-1 ${
                    segment <= strength.score
                      ? strength.color
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3, delay: segment * 0.05 }}
                  style={{ originX: 0 }}
                />
              ))}
            </div>
            <p className={`text-xs ${
              strength.level === 'weak'
                ? 'text-red-500'
                : strength.level === 'medium'
                  ? 'text-amber-500'
                  : 'text-emerald-500'
            }`}>
              {strength.label}
            </p>
          </motion.div>
        )}

        {/* Error message */}
        <ErrorMessage message={errors.password} />
      </div>
    </div>
  );
}

/* ── Reusable input field with icon, focus glow, error ────── */
function InputField({ icon, label, id, type, placeholder, value, onChange, error, focused, onFocus, onBlur }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
        {label}
      </label>
      <motion.div
        className={`flex items-center rounded-xl border-2 bg-white dark:bg-gray-800
          transition-shadow duration-200
          ${
            error
              ? 'border-red-400 dark:border-red-500'
              : focused
                ? 'border-indigo-500 shadow-[0_0_0_3px_rgba(99,102,241,0.15)]'
                : 'border-gray-200 dark:border-gray-700'
          }`}
        animate={focused ? { scale: 1.01 } : { scale: 1 }}
        transition={{ duration: 0.15 }}
      >
        <span className="pl-3.5 text-gray-400 dark:text-gray-500">{icon}</span>
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          className="flex-1 px-3 py-3 bg-transparent text-gray-900 dark:text-white placeholder-gray-400
            dark:placeholder-gray-500 outline-none text-sm"
        />
      </motion.div>
      <ErrorMessage message={error} />
    </div>
  );
}

/* ── Animated error message ───────────────────────────────── */
function ErrorMessage({ message }) {
  return (
    <AnimatePresence mode="wait">
      {message && (
        <motion.p
          key={message}
          className="flex items-center gap-1.5 mt-2 text-sm text-red-500"
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Info className="w-4 h-4 flex-shrink-0" />
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
