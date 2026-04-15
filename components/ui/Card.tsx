'use client'

import { motion } from 'framer-motion'
import { type HTMLAttributes } from 'react'
import { scaleIn, viewportOnce } from '@/lib/animations'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'elevated'
  animated?: boolean
  hoverable?: boolean
}

const variantStyles = {
  default: [
    'bg-[var(--bg-elevated)]',
    'border border-[var(--border)]',
    'rounded-2xl',
  ].join(' '),
  glass: [
    'bg-white/70 dark:bg-white/5',
    'backdrop-blur-xl',
    'border border-white/40 dark:border-white/10',
    'rounded-2xl',
  ].join(' '),
  elevated: [
    'bg-[var(--bg-elevated)]',
    'shadow-[var(--shadow-md)]',
    'border border-[var(--border)]',
    'rounded-2xl',
  ].join(' '),
}

export default function Card({
  variant = 'default',
  animated = true,
  hoverable = true,
  className = '',
  children,
  ...rest
}: CardProps) {
  const base = [
    'p-7 overflow-hidden',
    'transition-all duration-300',
    hoverable
      ? 'card-glow cursor-pointer hover:border-[var(--color-primary-300)] dark:hover:border-[var(--color-primary-700)]'
      : '',
  ].join(' ')

  if (animated) {
    return (
      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className={`${base} ${variantStyles[variant]} ${className}`}
        {...(rest as React.ComponentProps<typeof motion.div>)}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div
      className={`${base} ${variantStyles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
