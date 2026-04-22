'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { staggerContainer, staggerItem } from '@/lib/animations'
import { Radio, ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[var(--bg)]"
      aria-labelledby="hero-heading"
    >
      {/* ── Animated BG Orbs ── */}
      <div className="glow-orb h-[600px] w-[600px] bg-[var(--color-primary-500)] opacity-[0.10] dark:opacity-[0.18] -top-48 -right-48" aria-hidden="true" />
      <div className="glow-orb h-[450px] w-[450px] bg-[var(--color-accent-500)] opacity-[0.07] dark:opacity-[0.12] bottom-0 -left-24" aria-hidden="true" />
      <div className="glow-orb h-[280px] w-[280px] bg-[var(--color-amber-400)] opacity-[0.06] dark:opacity-[0.08] top-1/3 left-1/2 -translate-x-1/2" aria-hidden="true" />

      {/* ── Noise ── */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* ── Grid ── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
        style={{
          backgroundImage: 'linear-gradient(var(--fg) 1px, transparent 1px), linear-gradient(90deg, var(--fg) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="container-default relative z-10 pt-28 pb-16 sm:pt-32 sm:pb-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl flex flex-col items-start text-left"
        >
          {/* ── Eyebrow ── */}
          <motion.div variants={staggerItem} className="mb-7 flex flex-wrap items-center justify-start gap-3">

            <span className="chip border bg-[rgba(99,102,241,0.08)] text-[var(--color-primary-600)] dark:text-[var(--color-primary-400)] border-[rgba(99,102,241,0.2)] text-xs sm:text-sm font-semibold">
              Global Vision - Indian Roots
            </span>
            <span className="chip border bg-[rgba(139,92,246,0.08)] text-[#7c3aed] dark:text-[#a78bfa] border-[rgba(139,92,246,0.2)] text-xs sm:text-sm font-semibold">
              14+ Years Experience
            </span>
          </motion.div>

          {/* ── Headline ── */}
          <motion.div variants={staggerItem}>
            <h1
              id="hero-heading"
              className="mb-6 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] text-[var(--fg)] text-balance"
            >
              Designing Scalable
              <br />
              <span className="gradient-text">Systems,</span>
              <br />
              Not Just Screens.
            </h1>
          </motion.div>

          {/* ── Subtext ── */}
          <motion.div variants={staggerItem}>
            <p className="mb-10 max-w-2xl text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed text-balance">
              Lead UX Designer specializing in healthcare SaaS, enterprise design systems,
              and frontend-aligned product architecture at{' '}
              <span className="font-semibold text-[var(--fg)]">UniteCare Software Solutions</span>.
            </p>
          </motion.div>

          {/* ── CTAs ── */}
          <motion.div variants={staggerItem} className="flex flex-wrap items-center justify-start gap-4">
            <Button variant="primary" size="lg" id="hero-cta-work">
              <Link href="/case-studies" className="flex items-center gap-2.5">
                View Case Studies
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </Link>
            </Button>
            <Button variant="outline" size="lg" id="hero-cta-resume">
              <a href="/docs/Smith Immanuel G - New Resume.pdf" download className="flex items-center gap-2.5">
                Download Resume
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Scroll indicator — always visible in viewport ── */}
      <motion.a
        href="#stats"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group cursor-pointer z-10"
        aria-label="Scroll to stats"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--fg-subtle)] group-hover:text-[var(--color-primary-500)] transition-colors duration-200">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} strokeWidth={1.75} className="text-[var(--color-primary-400)]" />
        </motion.div>
      </motion.a>
    </section>
  )
}
