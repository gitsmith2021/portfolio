'use client'

import { motion } from 'framer-motion'
import { slideUp, viewportOnce } from '@/lib/animations'
import Typography from '@/components/ui/Typography'
import {
  Target,
  Layers,
  Code2,
  PenTool,
  GitBranch,
  Sparkles,
} from 'lucide-react'

// ─────────────────────────────────────────
//  Capabilities Data
// ─────────────────────────────────────────
const capabilities = [
  {
    category: 'UX & Product Thinking',
    color: 'from-[var(--color-primary-500)] to-[#8b5cf6]',
    bgColor: 'bg-[rgba(99,102,241,0.07)] dark:bg-[rgba(99,102,241,0.12)]',
    borderColor: 'border-[var(--color-primary-200)] dark:border-[var(--color-primary-800)]',
    Icon: Target,
    iconColor: 'text-[var(--color-primary-500)]',
    items: ['UX Strategy', 'Information Architecture', 'Interaction Design', 'User Research & Testing', 'Journey Mapping'],
  },
  {
    category: 'Design Systems & UI',
    color: 'from-[#8b5cf6] to-[var(--color-accent-500)]',
    bgColor: 'bg-[rgba(139,92,246,0.07)] dark:bg-[rgba(139,92,246,0.12)]',
    borderColor: 'border-[#c4b5fd] dark:border-[#5b21b6]',
    Icon: Layers,
    iconColor: 'text-[#7c3aed]',
    items: ['Design Systems Architecture', 'Component Libraries', 'Token-based Design', 'Figma Variables', 'Accessibility (WCAG)'],
  },
  {
    category: 'Frontend & Technical Depth',
    color: 'from-[var(--color-accent-500)] to-[#f97316]',
    bgColor: 'bg-[rgba(236,72,153,0.07)] dark:bg-[rgba(236,72,153,0.12)]',
    borderColor: 'border-[#fbcfe8] dark:border-[#831843]',
    Icon: Code2,
    iconColor: 'text-[var(--color-accent-600)]',
    items: ['HTML5, CSS3, SCSS', 'Angular-based UI Design', 'Bootstrap, Kendo UI, Material UI', 'Responsive UI Architecture'],
  },
  {
    category: 'Tools & Design Execution',
    color: 'from-[#f97316] to-[#eab308]',
    bgColor: 'bg-[rgba(249,115,22,0.07)] dark:bg-[rgba(249,115,22,0.12)]',
    borderColor: 'border-[#fed7aa] dark:border-[#7c2d12]',
    Icon: PenTool,
    iconColor: 'text-[#f97316]',
    items: ['Figma (Advanced)', 'Adobe Photoshop & Illustrator', 'Prototyping & InVision', 'Azure DevOps / TFS'],
  },
  {
    category: 'Workflow & Collaboration',
    color: 'from-[#eab308] to-[var(--color-emerald-500)]',
    bgColor: 'bg-[rgba(234,179,8,0.07)] dark:bg-[rgba(234,179,8,0.12)]',
    borderColor: 'border-[#fef08a] dark:border-[#78350f]',
    Icon: GitBranch,
    iconColor: 'text-[#ca8a04]',
    items: ['Agile / Scrum Methodology', 'Cross-functional Leadership', 'Developer Handoff Optimization', 'Stakeholder Alignment'],
  },
  {
    category: 'AI & Modern Workflows',
    color: 'from-[var(--color-emerald-500)] to-[var(--color-primary-500)]',
    bgColor: 'bg-[rgba(16,185,129,0.07)] dark:bg-[rgba(16,185,129,0.12)]',
    borderColor: 'border-[#a7f3d0] dark:border-[#064e3b]',
    Icon: Sparkles,
    iconColor: 'text-[var(--color-emerald-500)]',
    items: ['Prompt Engineering (Claude, Gemini)', 'AI-Assisted Design Workflows', 'Rapid Prototyping with AI Tools'],
  },
]

// ─────────────────────────────────────────
//  Component
// ─────────────────────────────────────────
export default function Capabilities() {
  return (
    <section
      className="border-t border-[var(--border)] py-24 sm:py-32 bg-[var(--bg)]"
      aria-labelledby="capabilities-heading"
    >
      <div className="container-default">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16"
        >
          <span className="chip chip-primary mb-5 inline-flex">// Core Skillset</span>
          <Typography
            variant="h2"
            id="capabilities-heading"
            className="max-w-3xl text-balance"
          >
            A full-stack design capability — from research to{' '}
            <span className="gradient-text">engineering alignment.</span>
          </Typography>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((group, index) => (
            <motion.div
              key={group.category}
              variants={slideUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ ...viewportOnce, margin: '-40px' }}
              transition={{ delay: index * 0.08 }}
              className={`rounded-2xl p-7 border ${group.bgColor} ${group.borderColor} group transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]`}
            >
              {/* Category header */}
              <div className="flex items-start gap-3 mb-5">
                <div className={`p-2 rounded-lg bg-white/60 dark:bg-white/5 border border-white/80 dark:border-white/10 ${group.iconColor} shrink-0`}>
                  <group.Icon size={18} strokeWidth={1.75} />
                </div>
                <h3
                  className={`text-sm font-bold tracking-wide uppercase leading-snug pt-1.5 bg-gradient-to-r ${group.color} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}
                >
                  {group.category}
                </h3>
              </div>

              {/* Skill items */}
              <ul className="flex flex-col gap-2.5" role="list">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r ${group.color} opacity-70`}
                      aria-hidden="true"
                    />
                    <span className="text-sm text-[var(--fg-muted)]">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
