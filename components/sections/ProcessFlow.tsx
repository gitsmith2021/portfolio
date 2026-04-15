'use client'

import { motion } from 'framer-motion'
import { slideUp, viewportOnce } from '@/lib/animations'
import Typography from '@/components/ui/Typography'

const processSteps = [
  {
    step: '01',
    title: 'Research & Insights',
    description: 'Deep contextual inquiry inside real clinical environments. Understanding users before touching Figma.',
    color: 'from-[var(--color-primary-500)] to-[#8b5cf6]',
    glow: 'rgba(99,102,241,0.4)',
  },
  {
    step: '02',
    title: 'Problem Framing',
    description: 'Synthesizing messy research into clean problem statements. What are we actually solving?',
    color: 'from-[#8b5cf6] to-[var(--color-accent-500)]',
    glow: 'rgba(139,92,246,0.4)',
  },
  {
    step: '03',
    title: 'Systems Architecture',
    description: 'Designing the information architecture and component system before the first high-fidelity frame.',
    color: 'from-[var(--color-accent-500)] to-[#f97316]',
    glow: 'rgba(236,72,153,0.4)',
  },
  {
    step: '04',
    title: 'Execution & Prototyping',
    description: 'Token-driven, accessible, high-fidelity Figma prototypes. Validated with real users.',
    color: 'from-[#f97316] to-[#eab308]',
    glow: 'rgba(249,115,22,0.4)',
  },
  {
    step: '05',
    title: 'Developer Handoff',
    description: 'Speaking Angular and SCSS. Precision documentation so design survives the handoff.',
    color: 'from-[#eab308] to-[var(--color-emerald-500)]',
    glow: 'rgba(234,179,8,0.4)',
  },
  {
    step: '06',
    title: 'Iteration & Impact',
    description: 'Continuous loops: analytics, user feedback, business impact measurement. Design never stops.',
    color: 'from-[var(--color-emerald-500)] to-[var(--color-primary-500)]',
    glow: 'rgba(16,185,129,0.4)',
  },
]

export default function ProcessFlow() {
  return (
    <section
      className="py-24 sm:py-32 bg-[var(--bg-surface)]"
      aria-labelledby="process-heading"
    >
      <div className="container-default">
        {/* Header */}
        <div className="grid gap-16 lg:grid-cols-[1fr_2fr] items-start mb-16">
          <motion.div
            variants={slideUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:sticky lg:top-32"
          >
            <span className="chip chip-primary mb-5 inline-flex">// End-to-End Process</span>
            <Typography variant="h2" id="process-heading" className="mb-6 text-balance">
              How I turn complexity into{' '}
              <span className="gradient-text">clarity.</span>
            </Typography>
            <Typography variant="body-lg" muted className="leading-relaxed">
              Great UX isn&apos;t about pretty screens. It&apos;s about rigorous thinking,
              precise execution, and seamless engineering alignment.
            </Typography>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2">
            {processSteps.map((item, index) => (
              <motion.div
                key={item.step}
                variants={slideUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ ...viewportOnce, margin: '-40px' }}
                transition={{ delay: index * 0.07 }}
                className="group relative rounded-2xl p-6 bg-[var(--bg-elevated)] border border-[var(--border)] overflow-hidden
                           transition-all duration-300 hover:-translate-y-1"
                style={{ ['--glow' as string]: item.glow }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{ boxShadow: `0 0 30px ${item.glow}`, zIndex: -1 }}
                />

                {/* Step number */}
                <span
                  className={`inline-block text-xs font-bold tracking-[0.15em] uppercase mb-4 bg-gradient-to-r ${item.color} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}
                >
                  Step {item.step}
                </span>

                {/* Step number watermark */}
                <div
                  className={`absolute -top-2 -right-2 text-[80px] font-black leading-none select-none pointer-events-none opacity-[0.04] bg-gradient-to-br ${item.color} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}
                  aria-hidden="true"
                >
                  {item.step}
                </div>

                <h3 className="text-base font-semibold text-[var(--fg)] mb-2.5 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
