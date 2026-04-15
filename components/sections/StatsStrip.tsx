'use client'

import { motion } from 'framer-motion'
import { fadeIn, viewportOnce } from '@/lib/animations'

const stats = [
  { value: '10+', label: 'Years of Craft', gradient: 'from-[var(--color-primary-500)] to-[#8b5cf6]' },
  { value: '5+',  label: 'Design Systems Built', gradient: 'from-[#8b5cf6] to-[var(--color-accent-500)]' },
  { value: '3+',  label: 'Teams Led', gradient: 'from-[var(--color-accent-500)] to-[#f97316]' },
  { value: '1',   label: 'US Client Visit', gradient: 'from-[#f97316] to-[var(--color-amber-500)]' },
]

export default function StatsStrip() {
  return (
    <section
      id="stats"
      className="bg-[var(--bg)] border-t border-[var(--border)] py-12 sm:py-16 overflow-hidden"
      aria-label="Key statistics"
    >
      <div className="container-default">
        {/* Heading */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-10"
        >
          <span className="chip chip-primary">// By the Numbers</span>
        </motion.div>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8"
        >
          {stats.map(({ value, label, gradient }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group flex flex-col items-center sm:items-start gap-1.5 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] hover:border-transparent hover:shadow-[var(--shadow-md)] transition-all duration-300 text-center sm:text-left relative overflow-hidden"
            >
              {/* Gradient top accent bar */}
              <span
                className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                aria-hidden="true"
              />
              <span
                className={`text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r ${gradient} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}
              >
                {value}
              </span>
              <span className="text-sm text-[var(--fg-muted)] font-medium leading-snug">{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
