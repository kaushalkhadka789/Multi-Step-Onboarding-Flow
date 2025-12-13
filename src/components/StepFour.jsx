/**
 * StepFour.jsx — Review & Submit
 * ─────────────────────────────────────────────────────────────
 * Displays all entered data in organized summary cards.
 *
 * ANIMATION NOTES:
 *   • Each card uses staggerChildren for a cascading reveal —
 *     the parent container has staggerChildren: 0.1, and each
 *     child card animates in with y-offset + opacity.
 *   • "Edit" links on each section jump back to the relevant
 *     step using the onEditStep callback.
 *   • The submit button has a loading spinner animation
 *     during the simulated async submission.
 */

import { motion } from 'framer-motion';
import {
  User, Mail, Lock, UserCircle, Briefcase, FileText,
  Sparkles, Bell, Megaphone, ChevronRight, Loader2, ClipboardCheck, Pencil
} from 'lucide-react';
import { INTEREST_TAGS } from '../constants';

// Stagger animation variants for the card container
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function StepFour({ formData, onEditStep, onSubmit, isSubmitting }) {
  // Resolve interest IDs to labels
  const selectedInterests = (formData.interests || [])
    .map((id) => INTEREST_TAGS.find((t) => t.id === id))
    .filter(Boolean);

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
          <ClipboardCheck className="w-8 h-8 text-indigo-500" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Review your details</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Make sure everything looks good</p>
      </div>

      {/* ── Summary cards with stagger animation ──────────── */}
      <motion.div
        className="space-y-4"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* Account info card */}
        <SummaryCard title="Account" onEdit={() => onEditStep(0)}>
          <div className="space-y-2.5">
            <InfoRow icon={<User className="w-4 h-4" />} label="Name" value={formData.name} />
            <InfoRow icon={<Mail className="w-4 h-4" />} label="Email" value={formData.email} />
            <InfoRow icon={<Lock className="w-4 h-4" />} label="Password" value={'•'.repeat(formData.password.length)} />
          </div>
        </SummaryCard>

        {/* Profile card */}
        <SummaryCard title="Profile" onEdit={() => onEditStep(1)}>
          <div className="space-y-2.5">
            <InfoRow
              icon={<UserCircle className="w-4 h-4" />}
              label="Avatar"
              value={formData.avatarUploaded ? 'Uploaded' : 'Not set'}
            />
            <InfoRow
              icon={<FileText className="w-4 h-4" />}
              label="Bio"
              value={formData.bio || 'Not provided'}
            />
            <InfoRow
              icon={<Briefcase className="w-4 h-4" />}
              label="Role"
              value={formData.role}
            />
          </div>
        </SummaryCard>

        {/* Preferences card */}
        <SummaryCard title="Preferences" onEdit={() => onEditStep(2)}>
          <div className="space-y-3">
            {/* Interests */}
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Interests</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedInterests.map((tag) => (
                  <span
                    key={tag.id}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium
                      bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                  >
                    {tag.icon} {tag.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Notifications */}
            <div className="flex items-center gap-4 text-sm">
              <NotifBadge icon={<Mail className="w-3.5 h-3.5" />} label="Email" on={formData.notifications.email} />
              <NotifBadge icon={<Bell className="w-3.5 h-3.5" />} label="Push" on={formData.notifications.push} />
              <NotifBadge icon={<Megaphone className="w-3.5 h-3.5" />} label="Marketing" on={formData.notifications.marketing} />
            </div>
          </div>
        </SummaryCard>
      </motion.div>

      {/* ── Submit button ─────────────────────────────────── */}
      <motion.button
        type="button"
        onClick={onSubmit}
        disabled={isSubmitting}
        className={`w-full py-3.5 rounded-xl font-semibold text-white text-sm
          flex items-center justify-center gap-2
          transition-all duration-200
          ${
            isSubmitting
              ? 'bg-indigo-400 cursor-not-allowed'
              : 'bg-indigo-500 hover:bg-indigo-600 shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30'
          }`}
        whileHover={!isSubmitting ? { scale: 1.01 } : {}}
        whileTap={!isSubmitting ? { scale: 0.98 } : {}}
      >
        {isSubmitting ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              <Loader2 className="w-5 h-5" />
            </motion.div>
            Creating your account...
          </>
        ) : (
          <>
            Complete Setup
            <ChevronRight className="w-5 h-5" />
          </>
        )}
      </motion.button>
    </div>
  );
}

/* ── Sub-components ───────────────────────────────────────── */

function SummaryCard({ title, onEdit, children }) {
  return (
    <motion.div
      className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700/50
        shadow-sm"
      variants={cardVariants}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{title}</h3>
        <motion.button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1 text-xs font-medium text-indigo-500 hover:text-indigo-600
            dark:text-indigo-400 dark:hover:text-indigo-300"
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.95 }}
        >
          <Pencil className="w-3 h-3" />
          Edit
        </motion.button>
      </div>
      {children}
    </motion.div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-gray-400 dark:text-gray-500">{icon}</span>
      <span className="text-gray-500 dark:text-gray-400 w-16 flex-shrink-0">{label}</span>
      <span className="text-gray-900 dark:text-white font-medium truncate">{value}</span>
    </div>
  );
}

function NotifBadge({ icon, label, on }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium
        ${
          on
            ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
            : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
        }`}
    >
      {icon} {label} {on ? 'On' : 'Off'}
    </span>
  );
}
