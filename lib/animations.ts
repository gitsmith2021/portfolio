import { type Variants } from 'framer-motion'

// ─────────────────────────────────────────
//  Fade In
// ─────────────────────────────────────────
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

// ─────────────────────────────────────────
//  Slide Up
// ─────────────────────────────────────────
export const slideUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─────────────────────────────────────────
//  Slide Down
// ─────────────────────────────────────────
export const slideDown: Variants = {
  hidden: { opacity: 0, y: -16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─────────────────────────────────────────
//  Scale In
// ─────────────────────────────────────────
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─────────────────────────────────────────
//  Stagger Container — wraps staggered children
// ─────────────────────────────────────────
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
}

// ─────────────────────────────────────────
//  Stagger Item — child of staggerContainer
// ─────────────────────────────────────────
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─────────────────────────────────────────
//  Common viewport trigger settings
// ─────────────────────────────────────────
export const viewportOnce = { once: true, amount: 0.2 } as const

// ─────────────────────────────────────────
//  Button interaction variants
// ─────────────────────────────────────────
export const buttonTap = { scale: 0.96 } as const
export const buttonHover = { scale: 1.03 } as const
