'use client'

import { motion } from 'framer-motion'
import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { buttonHover, buttonTap } from '@/lib/animations'

export type ButtonVariant = 'primary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'relative overflow-hidden text-white font-semibold',
    'bg-gradient-to-r from-[var(--color-primary-600)] via-[var(--color-primary-500)] to-[#8b5cf6]',
    'hover:from-[var(--color-primary-700)] hover:to-[#7c3aed]',
    'shadow-[0_4px_15px_rgba(99,102,241,0.4)]',
    'hover:shadow-[0_6px_25px_rgba(99,102,241,0.55)]',
    'border border-[rgba(255,255,255,0.15)]',
    'active:scale-[0.98]',
  ].join(' '),
  outline: [
    'bg-transparent font-semibold',
    'border-2 border-[var(--color-primary-400)]',
    'text-[var(--color-primary-600)]',
    'dark:text-[var(--color-primary-300)]',
    'hover:bg-[var(--color-primary-500)] hover:text-white hover:border-[var(--color-primary-500)]',
    'hover:shadow-[0_4px_15px_rgba(99,102,241,0.35)]',
    'transition-all duration-200',
  ].join(' '),
  ghost: [
    'bg-transparent text-[var(--fg-muted)] font-medium',
    'border border-transparent',
    'hover:bg-[var(--bg-surface)] hover:text-[var(--fg)]',
    'hover:border-[var(--border)]',
  ].join(' '),
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  md: 'px-7 py-3.5 text-sm rounded-xl gap-2',
  lg: 'px-9 py-4 text-base rounded-2xl gap-2.5',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      className = '',
      children,
      disabled,
      ...rest
    },
    ref,
  ) => {
    const base = [
      'inline-flex items-center justify-center',
      'transition-all duration-200 cursor-pointer',
      'disabled:opacity-50 disabled:pointer-events-none',
      'focus-visible:outline-none focus-visible:ring-2',
      'focus-visible:ring-[var(--color-primary-400)] focus-visible:ring-offset-2',
      'focus-visible:ring-offset-[var(--bg)]',
    ].join(' ')

    return (
      <motion.button
        ref={ref}
        whileHover={buttonHover}
        whileTap={buttonTap}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        disabled={disabled || isLoading}
        className={`${base} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...(rest as React.ComponentProps<typeof motion.button>)}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Loading…
          </span>
        ) : (
          children
        )}
      </motion.button>
    )
  },
)

Button.displayName = 'Button'
export default Button
