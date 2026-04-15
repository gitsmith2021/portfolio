import { type HTMLAttributes } from 'react'
import { type ElementType } from 'react'

// ─────────────────────────────────────────
//  Types
// ─────────────────────────────────────────
type TextVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'body-lg'
  | 'body'
  | 'body-sm'
  | 'caption'
  | 'overline'

interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant: TextVariant
  as?: ElementType
  gradient?: boolean
  muted?: boolean
}

// ─────────────────────────────────────────
//  Style Maps
// ─────────────────────────────────────────
const variantMap: Record<TextVariant, { tag: ElementType; className: string }> =
  {
    h1: {
      tag: 'h1',
      className:
        'text-4xl font-bold tracking-tight leading-tight sm:text-5xl md:text-6xl lg:text-7xl',
    },
    h2: {
      tag: 'h2',
      className:
        'text-3xl font-bold tracking-tight leading-tight sm:text-4xl md:text-5xl',
    },
    h3: {
      tag: 'h3',
      className: 'text-xl font-semibold tracking-tight sm:text-2xl',
    },
    h4: {
      tag: 'h4',
      className: 'text-lg font-semibold tracking-tight',
    },
    'body-lg': {
      tag: 'p',
      className: 'text-lg leading-relaxed',
    },
    body: {
      tag: 'p',
      className: 'text-base leading-relaxed',
    },
    'body-sm': {
      tag: 'p',
      className: 'text-sm leading-relaxed',
    },
    caption: {
      tag: 'span',
      className: 'text-xs font-medium',
    },
    overline: {
      tag: 'span',
      className:
        'text-xs font-semibold uppercase tracking-widest',
    },
  }

// ─────────────────────────────────────────
//  Component
// ─────────────────────────────────────────
export default function Typography({
  variant,
  as,
  gradient = false,
  muted = false,
  className = '',
  children,
  ...rest
}: TypographyProps) {
  const { tag: DefaultTag, className: variantClass } = variantMap[variant]
  const Tag = as ?? DefaultTag

  const colorClass = gradient
    ? 'gradient-text'
    : muted
      ? 'text-[var(--fg-muted)]'
      : 'text-[var(--fg)]'

  return (
    <Tag
      className={`${variantClass} ${colorClass} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
