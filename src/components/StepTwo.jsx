/**
 * StepTwo.jsx — Profile Details
 * ─────────────────────────────────────────────────────────────
 * Fields: Avatar upload placeholder, Bio, Role dropdown.
 *
 * ANIMATION NOTES:
 *   • The avatar area has a whileHover scale effect and
 *     swaps between an "upload" state and "uploaded" state
 *     with a crossfade via AnimatePresence.
 *   • The bio textarea includes a live character counter
 *     that changes color near the limit.
 *   • The role dropdown uses the same focus-glow pattern
 *     as StepOne inputs for visual consistency.
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, UserCircle, Briefcase, FileText, Info, Check } from 'lucide-react';
import { ROLES } from '../constants';

const BIO_MAX_LENGTH = 160;

export default function StepTwo({ formData, onChange, errors }) {
  const [focused, setFocused] = useState(null);

  const handleChange = (field) => (e) => {
    onChange(field, e.target.value);
  };

  const toggleAvatar = () => {
    onChange('avatarUploaded', !formData.avatarUploaded);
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
          <UserCircle className="w-8 h-8 text-indigo-500" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Complete your profile</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Help others get to know you</p>
      </div>

      {/* ── Avatar upload placeholder ─────────────────────── */}
      <div className="flex justify-center">
        <motion.button
          type="button"
          onClick={toggleAvatar}
          className={`relative w-28 h-28 rounded-full flex items-center justify-center
            transition-colors duration-300 overflow-hidden
            ${
              formData.avatarUploaded
                ? 'bg-indigo-500'
                : 'bg-gray-50 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-indigo-400 dark:hover:border-indigo-500'
            }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            {formData.avatarUploaded ? (
              <motion.div
                key="uploaded"
                className="flex flex-col items-center text-white"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <UserCircle className="w-12 h-12" />
                <span className="text-[10px] mt-0.5 font-medium">Uploaded</span>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                className="flex flex-col items-center text-gray-400 dark:text-gray-500"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Camera className="w-8 h-8" />
                <span className="text-[10px] mt-1 font-medium">Add photo</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Animated ring on "uploaded" state */}
          {formData.avatarUploaded && (
            <motion.div
              className="absolute inset-0 rounded-full border-3 border-indigo-300 dark:border-indigo-400"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            />
          )}
        </motion.button>
      </div>
      <p className="text-center text-xs text-gray-400 dark:text-gray-500">Click to simulate upload</p>

      {/* ── Bio textarea ──────────────────────────────────── */}
      <div>
        <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          Bio <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <motion.div
          className={`rounded-xl border-2 bg-white dark:bg-gray-800 transition-shadow duration-200
            ${
              focused === 'bio'
                ? 'border-indigo-500 shadow-[0_0_0_3px_rgba(99,102,241,0.15)]'
                : 'border-gray-200 dark:border-gray-700'
            }`}
          animate={focused === 'bio' ? { scale: 1.01 } : { scale: 1 }}
          transition={{ duration: 0.15 }}
        >
          <div className="flex items-start p-3 gap-3">
            <FileText className="w-5 h-5 text-gray-400 dark:text-gray-500 mt-0.5 flex-shrink-0" />
            <textarea
              id="bio"
              rows={3}
              maxLength={BIO_MAX_LENGTH}
              placeholder="Tell us a bit about yourself..."
              value={formData.bio}
              onChange={handleChange('bio')}
              onFocus={() => setFocused('bio')}
              onBlur={() => setFocused(null)}
              className="flex-1 bg-transparent text-gray-900 dark:text-white placeholder-gray-400
                dark:placeholder-gray-500 outline-none text-sm resize-none"
            />
          </div>
        </motion.div>
        <div className="flex justify-end mt-1.5">
          <span
            className={`text-xs transition-colors ${
              formData.bio.length > BIO_MAX_LENGTH * 0.9
                ? 'text-amber-500'
                : 'text-gray-400 dark:text-gray-500'
            }`}
          >
            {formData.bio.length}/{BIO_MAX_LENGTH}
          </span>
        </div>
      </div>

      {/* ── Role dropdown ─────────────────────────────────── */}
      <div>
        <label htmlFor="role" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          Role / Occupation
        </label>
        <motion.div
          className={`flex items-center rounded-xl border-2 bg-white dark:bg-gray-800
            transition-shadow duration-200
            ${
              errors.role
                ? 'border-red-400 dark:border-red-500'
                : focused === 'role'
                  ? 'border-indigo-500 shadow-[0_0_0_3px_rgba(99,102,241,0.15)]'
                  : 'border-gray-200 dark:border-gray-700'
            }`}
          animate={focused === 'role' ? { scale: 1.01 } : { scale: 1 }}
          transition={{ duration: 0.15 }}
        >
          <span className="pl-3.5 text-gray-400 dark:text-gray-500">
            <Briefcase className="w-5 h-5" />
          </span>
          <select
            id="role"
            value={formData.role}
            onChange={handleChange('role')}
            onFocus={() => setFocused('role')}
            onBlur={() => setFocused(null)}
            className="flex-1 px-3 py-3 bg-transparent text-gray-900 dark:text-white outline-none text-sm
              appearance-none cursor-pointer"
          >
            <option value="" className="dark:bg-gray-800">Select your role</option>
            {ROLES.map((role) => (
              <option key={role} value={role} className="dark:bg-gray-800">
                {role}
              </option>
            ))}
          </select>
        </motion.div>

        {/* Error message */}
        <AnimatePresence mode="wait">
          {errors.role && (
            <motion.p
              className="flex items-center gap-1.5 mt-2 text-sm text-red-500"
              initial={{ opacity: 0, y: -4, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -4, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Info className="w-4 h-4 flex-shrink-0" />
              {errors.role}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
