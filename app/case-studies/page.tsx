import type { Metadata } from 'next'
import SectionWrapper from '@/components/sections/SectionWrapper'
import Typography from '@/components/ui/Typography'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Deep dives into complex healthcare SaaS challenges, enterprise design systems, and clinical analytics.',
}

const caseStudies = [
  {
    id: 'cs-emr',
    title: 'Unified Healthcare EMR Platform',
    category: 'UX Architecture & Strategy',
    platform: 'Web & Tablet — Angular SaaS',
    duration: '8+ months',
    role: 'Lead UX Designer',
    outcome: 'Reduced patient charting time; adopted by clinical teams nationally',
    gradient: 'from-[var(--color-primary-500)] to-[#8b5cf6]',
    accentBg: 'bg-[rgba(99,102,241,0.07)]',
    accentBorder: 'border-[rgba(99,102,241,0.2)]',
    problem: 'Clinical staff were navigating 4 disconnected legacy modules to complete a single patient visit, causing high cognitive load, frequent data entry errors, and clinician burnout — a direct patient safety concern.',
    constraints: 'HIPAA compliance, integration with 10+ year-old backend databases, strict resistance to change from senior clinical staff, and zero tolerance for downtime during healthcare operations.',
    process: 'Conducted contextual inquiry in real clinical environments — observing doctors, nurses, and admin in their workflow. Mapped multi-role journeys across 5 user types. Moved from low-fidelity sketches to a modular, component-driven architecture in Figma. Prioritized scanability and minimal-tap data entry at every iteration.',
    tags: ['Healthcare SaaS', 'EMR', 'Journey Mapping', 'Information Architecture', 'Usability Testing', 'Angular'],
  },
  {
    id: 'cs-design-system',
    title: 'Modular Design System at Enterprise Scale',
    category: 'Design Systems Architecture',
    platform: 'Figma Variables → Angular/SCSS/Kendo UI',
    duration: '6 months',
    role: 'Design Systems Lead',
    outcome: 'Design inconsistency eliminated; developer handoff ~60% faster',
    gradient: 'from-[#8b5cf6] to-[var(--color-accent-500)]',
    accentBg: 'bg-[rgba(139,92,246,0.07)]',
    accentBorder: 'border-[rgba(139,92,246,0.2)]',
    problem: 'Product inconsistency multiplied across agile engineering teams. Duplicate UI components in Figma and Angular codebase meant designers and engineers solved the same problem twice, damaging enterprise customer trust.',
    constraints: 'Had to work within an existing Angular + Kendo UI + SCSS architecture without breaking in-production features. No dedicated migration sprint — all changes had to be incremental and backward-compatible.',
    process: 'Conducted a full UI audit across all product modules — cataloguing every component, spacing value, and color usage. Engineered a token system (semantic colors, typography, spacing, radius). Mapped each Figma component variant 1:1 to its Angular/Kendo UI implementation. Established governance models and contribution guidelines.',
    tags: ['Figma Variables', 'Design Tokens', 'Kendo UI', 'Angular', 'Component Governance', 'SCSS Architecture'],
  },
  {
    id: 'cs-dashboard',
    title: 'Doctor Intelligence & Analytics Dashboard',
    category: 'Data Visualization · Clinical Analytics',
    platform: 'Web Dashboard — Angular SaaS',
    duration: '4 months',
    role: 'Lead UX Designer',
    outcome: 'Significant increase in daily active usage among clinical analytics users',
    gradient: 'from-[var(--color-accent-500)] to-[#f97316]',
    accentBg: 'bg-[rgba(236,72,153,0.07)]',
    accentBorder: 'border-[rgba(236,72,153,0.2)]',
    problem: 'Hospital leadership had access to raw clinical data but zero meaningful insights. Generating monthly outcome reports required 40+ hours of manual Excel work. Dashboard complexity meant most users disengaged within seconds.',
    constraints: 'Massive data density requirements, API performance constraints limiting real-time rendering, and designing for non-technical senior stakeholders unfamiliar with data visualization conventions.',
    process: 'Facilitated stakeholder interviews to identify the true KPI hierarchy. Researched charting libraries for Angular performance. Designed progressive disclosure models surfacing high-level summaries first. Designed and documented an interactive spotlight tour to onboard new users through dashboard features.',
    tags: ['Data Visualization', 'Progressive Disclosure', 'Clinical Analytics', 'Stakeholder Interviews', 'Angular', 'Spotlight Tour'],
  },
]

export default function CaseStudiesPage() {
  return (
    <div className="bg-[var(--bg)]">

      {/* ── Header Hero ── */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 pb-14 bg-[var(--bg)]">
        <div className="glow-orb h-[500px] w-[500px] bg-[var(--color-primary-500)] opacity-[0.08] -top-32 -right-32" aria-hidden="true" />
        <div className="glow-orb h-[350px] w-[350px] bg-[var(--color-accent-500)] opacity-[0.06] bottom-0 -left-16" aria-hidden="true" />
        <div className="noise-overlay" aria-hidden="true" />

        <div className="container-default relative z-10">
          <span className="chip chip-primary mb-5 inline-flex">// Selected Case Studies</span>
          <h1 className="mb-5 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-tight">
            Solving complex problems{' '}
            <span className="gradient-text">at scale.</span>
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed text-balance">
            These aren&apos;t just screen designs. Each engagement required deep systems thinking, multi-stakeholder alignment, and tight collaboration between design and engineering. Visuals are available in-person due to NDAs.
          </p>
        </div>
      </section>

      {/* ── Case Studies ── */}
      <div className="container-default pb-24 sm:pb-32 flex flex-col gap-8 sm:gap-16">
        {caseStudies.map(({ id, title, category, platform, duration, role, outcome, gradient, accentBg, accentBorder, problem, constraints, process, tags }) => (
          <div
            key={id}
            id={id}
            className={`rounded-2xl sm:rounded-3xl border ${accentBorder} ${accentBg} overflow-hidden`}
          >
            {/* Gradient top bar */}
            <div className={`h-1 w-full bg-gradient-to-r ${gradient}`} aria-hidden="true" />

            <div className="grid lg:grid-cols-[1fr_1.6fr]">
              {/* Summary side */}
              <div className="p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-[var(--border)] bg-[var(--bg)] flex flex-col">
                <span className="text-xs font-bold tracking-widest uppercase text-[var(--fg-subtle)] mb-4 block">{category}</span>
                <h2
                  className={`text-xl sm:text-2xl font-bold tracking-tight text-balance leading-snug mb-6 bg-gradient-to-r ${gradient} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}
                >
                  {title}
                </h2>

                <div className="mt-auto grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--border)] pt-6">
                  {[
                    { label: 'Role', val: role },
                    { label: 'Duration', val: duration },
                    { label: 'Platform', val: platform },
                    { label: 'Outcome', val: outcome },
                  ].map(({ label, val }) => (
                    <div key={label} className={label === 'Platform' || label === 'Outcome' ? 'col-span-2' : ''}>
                      <span className="text-[10px] uppercase tracking-widest text-[var(--fg-subtle)] block mb-1">{label}</span>
                      <span className={`text-sm font-medium ${label === 'Outcome' ? 'text-[var(--fg)]' : 'text-[var(--fg-muted)]'}`}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deep dive side */}
              <div className="p-6 sm:p-10 flex flex-col gap-6 sm:gap-8 bg-[var(--bg-surface)]">
                {[
                  { heading: 'The Problem', body: problem },
                  { heading: 'Constraints', body: constraints },
                  { heading: 'Process & Execution', body: process },
                ].map(({ heading, body }) => (
                  <div key={heading}>
                    <h3 className="text-sm font-bold text-[var(--fg)] mb-2 tracking-tight">{heading}</h3>
                    <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{body}</p>
                  </div>
                ))}

                <div className="pt-4 border-t border-[var(--border)]">
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span key={tag} className="chip border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] text-[11px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── CTA ── */}
      <SectionWrapper className="bg-[var(--bg-surface)] border-t border-[var(--border)]">
        <div className="text-center max-w-xl mx-auto py-8 sm:py-12">
          <span className="chip chip-primary mb-5 inline-flex">// Let&apos;s Talk</span>
          <Typography variant="h2" className="mb-5 tracking-tight text-balance">
            Want to see the{' '}
            <span className="gradient-text">full Figma files?</span>
          </Typography>
          <Typography variant="body-lg" muted className="mb-8 text-balance">
            Full wireframe-to-prototype workflows, with complete user journey documentation, are available under NDA. Let&apos;s schedule a walkthrough.
          </Typography>
          <Button variant="primary" size="lg" id="case-studies-contact-cta">
            <Link href="/contact">Schedule a Walkthrough</Link>
          </Button>
        </div>
      </SectionWrapper>
    </div>
  )
}
