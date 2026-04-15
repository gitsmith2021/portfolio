'use client'

import { motion } from 'framer-motion'
import { type HTMLAttributes } from 'react'
import { slideUp, viewportOnce } from '@/lib/animations'

// ─────────────────────────────────────────
//  Types
// ─────────────────────────────────────────
interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  as?: 'section' | 'div' | 'article'
  contained?: boolean
}

// ─────────────────────────────────────────
//  Component
// ─────────────────────────────────────────
export default function SectionWrapper({
  as: Tag = 'section',
  contained = true,
  className = '',
  children,
  ...rest
}: SectionWrapperProps) {
  return (
    <Tag className={`section-padding ${className}`} {...rest}>
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className={contained ? 'container-default' : ''}
      >
        {children}
      </motion.div>
    </Tag>
  )
}
