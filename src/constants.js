/**
 * constants.js
 * ─────────────────────────────────────────────────────────────
 * Central configuration for the onboarding wizard.
 * Keeping all static data here makes each step component
 * purely presentational and easy to test in isolation.
 */

import { User, Mail, Lock, UserCircle, Briefcase, Sparkles, ClipboardCheck } from 'lucide-react';

/* ── Step definitions ─────────────────────────────────────── */
export const STEPS = [
  {
    id: 'account',
    title: 'Account',
    description: 'Set up your credentials',
    icon: User,
    fields: ['name', 'email', 'password'],
  },
  {
    id: 'profile',
    title: 'Profile',
    description: 'Tell us about yourself',
    icon: UserCircle,
    fields: ['role'],            // bio is optional
  },
  {
    id: 'preferences',
    title: 'Preferences',
    description: 'Customize your experience',
    icon: Sparkles,
    fields: ['interests'],       // at least 1 interest required
  },
  {
    id: 'review',
    title: 'Review',
    description: 'Confirm your details',
    icon: ClipboardCheck,
    fields: [],                  // no validation — summary only
  },
];

/* ── Role / occupation options ────────────────────────────── */
export const ROLES = [
  'Software Engineer',
  'Product Designer',
  'Product Manager',
  'Data Scientist',
  'Marketing Specialist',
  'DevOps Engineer',
  'UX Researcher',
  'Content Creator',
  'Founder / CEO',
  'Student',
  'Other',
];

/* ── Selectable interest tags for Step 3 ──────────────────── */
export const INTEREST_TAGS = [
  { id: 'design', label: 'Design', icon: '🎨' },
  { id: 'engineering', label: 'Engineering', icon: '⚙️' },
  { id: 'ai-ml', label: 'AI / ML', icon: '🤖' },
  { id: 'marketing', label: 'Marketing', icon: '📈' },
  { id: 'product', label: 'Product', icon: '📦' },
  { id: 'data', label: 'Data Science', icon: '📊' },
  { id: 'devops', label: 'DevOps', icon: '🔧' },
  { id: 'mobile', label: 'Mobile Dev', icon: '📱' },
  { id: 'web', label: 'Web Dev', icon: '🌐' },
  { id: 'security', label: 'Security', icon: '🔒' },
  { id: 'cloud', label: 'Cloud', icon: '☁️' },
  { id: 'gaming', label: 'Gaming', icon: '🎮' },
];

/* ── Password strength thresholds ─────────────────────────── */
export const PASSWORD_RULES = {
  minLength: 8,
  // Each rule adds 1 point to the strength score
  checks: [
    { regex: /.{8,}/, label: 'At least 8 characters' },
    { regex: /[A-Z]/, label: 'One uppercase letter' },
    { regex: /[0-9]/, label: 'One number' },
    { regex: /[^A-Za-z0-9]/, label: 'One special character' },
  ],
};

/* ── Default form data shape ──────────────────────────────── */
export const DEFAULT_FORM_DATA = {
  name: '',
  email: '',
  password: '',
  avatarUploaded: false,
  bio: '',
  role: '',
  interests: [],
  notifications: {
    email: true,
    push: true,
    marketing: false,
  },
};
