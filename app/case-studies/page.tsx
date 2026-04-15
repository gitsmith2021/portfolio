import type { Metadata } from 'next'
import SectionWrapper from '@/components/sections/SectionWrapper'
import Typography from '@/components/ui/Typography'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { CheckCircle2, Layers, Code2, Smartphone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Real projects by Smith Immanuel G — UX Strategy, UI Design and Angular frontend development across healthcare SaaS products.',
}

// ─────────────────────────────────────────
//  Role tags (consistent across all projects)
// ─────────────────────────────────────────
const roleTags = [
  { icon: Layers,      label: 'UX Strategy' },
  { icon: Code2,       label: 'UI Design' },
  { icon: Code2,       label: 'Angular Frontend Dev' },
  { icon: Smartphone,  label: 'Responsive-Ready' },
]

// ─────────────────────────────────────────
//  Flagship project — Unite 3.0
// ─────────────────────────────────────────
const unite3Modules = [
  {
    name: 'Doctor Dashboard',
    gradient: 'from-[var(--color-primary-500)] to-[#8b5cf6]',
    bg: 'bg-[rgba(99,102,241,0.08)]',
    border: 'border-[rgba(99,102,241,0.2)]',
    description: 'Real-time clinical overview for doctors — appointments, vitals, alerts, and patient queues in a unified, scannable layout optimised for clinical efficiency.',
  },
  {
    name: 'Billing Dashboard',
    gradient: 'from-[#8b5cf6] to-[var(--color-accent-500)]',
    bg: 'bg-[rgba(139,92,246,0.08)]',
    border: 'border-[rgba(139,92,246,0.2)]',
    description: 'Revenue cycle analytics and transaction tracking for billing teams. Complex data distilled into progressive, role-specific views with drill-down reports.',
  },
  {
    name: 'Scheduler',
    gradient: 'from-[var(--color-accent-500)] to-[#f97316]',
    bg: 'bg-[rgba(236,72,153,0.08)]',
    border: 'border-[rgba(236,72,153,0.2)]',
    description: 'Multi-resource appointment scheduling with drag-and-drop UX, conflict detection, and provider-view calendars handling complex clinic workflows.',
  },
  {
    name: 'Medical Records',
    gradient: 'from-[#f97316] to-[var(--color-amber-500)]',
    bg: 'bg-[rgba(249,115,22,0.08)]',
    border: 'border-[rgba(249,115,22,0.2)]',
    description: 'Structured patient history, lab results, prescriptions and clinical notes in a unified record — designed for speed of access during active consultations.',
  },
  {
    name: 'Billing Module',
    gradient: 'from-[var(--color-amber-500)] to-[var(--color-emerald-500)]',
    bg: 'bg-[rgba(234,179,8,0.08)]',
    border: 'border-[rgba(234,179,8,0.2)]',
    description: 'End-to-end billing and claims entry for clinical staff — form-driven workflows with validation, charge capture, and insurance routing logic.',
  },
]

// ─────────────────────────────────────────
//  Additional projects
// ─────────────────────────────────────────
const additionalProjects = [
  {
    id: 'unite-onboarding',
    name: 'Unite Onboarding Automation',
    abbr: 'UA',
    gradient: 'from-[var(--color-primary-500)] to-[#8b5cf6]',
    bg: 'bg-[rgba(99,102,241,0.07)]',
    border: 'border-[rgba(99,102,241,0.2)]',
    description:
      'Automated onboarding workflows for new clinical staff. Designed a guided, step-based onboarding experience — reducing setup time and support dependency.',
  },
  {
    id: 'unite-eclaims',
    name: 'Unite EClaims',
    abbr: 'UE',
    gradient: 'from-[#8b5cf6] to-[var(--color-accent-500)]',
    bg: 'bg-[rgba(139,92,246,0.07)]',
    border: 'border-[rgba(139,92,246,0.2)]',
    description:
      'WPF to Web Conversion — migrated a legacy Windows application to a modern Angular web platform. Maintained all business logic while delivering a responsive, accessible UI.',
  },
  {
    id: 'unite2',
    name: 'Unite 2.0',
    abbr: 'U2',
    gradient: 'from-[var(--color-accent-500)] to-[#f97316]',
    bg: 'bg-[rgba(236,72,153,0.07)]',
    border: 'border-[rgba(236,72,153,0.2)]',
    description:
      'Converted the existing WPF desktop app and Angular 1.6 codebase to Angular 6.0. Redesigned UI patterns to meet modern web standards across the platform.',
  },
  {
    id: 'unite-casesheet',
    name: 'Unite Casesheet Central Repository',
    abbr: 'UR',
    gradient: 'from-[#f97316] to-[var(--color-amber-500)]',
    bg: 'bg-[rgba(249,115,22,0.07)]',
    border: 'border-[rgba(249,115,22,0.2)]',
    description:
      'Centralised repository for all patient casesheets — structured data entry, search and retrieval UX designed for high-volume clinical documentation environments.',
  },
  {
    id: 'unite-consent',
    name: 'Unite Consent Forms',
    abbr: 'UF',
    gradient: 'from-[var(--color-amber-500)] to-[var(--color-emerald-500)]',
    bg: 'bg-[rgba(234,179,8,0.07)]',
    border: 'border-[rgba(234,179,8,0.2)]',
    description:
      'Digital consent form system for clinical procedures — replacing paper-based workflows with a trackable, legally compliant, multi-signature digital flow.',
  },
  {
    id: 'unite-homecare',
    name: 'Unite Homecare',
    abbr: 'UH',
    gradient: 'from-[var(--color-emerald-500)] to-[var(--color-primary-500)]',
    bg: 'bg-[rgba(16,185,129,0.07)]',
    border: 'border-[rgba(16,185,129,0.2)]',
    description:
      'Home care application for field service technicians syncing with external systems and the core Unite EMR. Offline-friendly, mobile-first design for on-site clinical visits.',
  },
  {
    id: 'unite-internal',
    name: 'Unite Internal Site',
    abbr: 'US',
    gradient: 'from-[var(--color-primary-500)] to-[var(--color-accent-500)]',
    bg: 'bg-[rgba(99,102,241,0.07)]',
    border: 'border-[rgba(99,102,241,0.2)]',
    description:
      'Internal company site for team communication, resource management, and product documentation — designed for daily use by cross-functional development and design teams.',
  },
]

export default function CaseStudiesPage() {
  return (
    <div className="bg-[var(--bg)]">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 pb-14 bg-[var(--bg)]">
        <div className="glow-orb h-[500px] w-[500px] bg-[var(--color-primary-500)] opacity-[0.08] -top-32 -right-32" aria-hidden="true" />
        <div className="glow-orb h-[350px] w-[350px] bg-[var(--color-accent-500)] opacity-[0.06] bottom-0 -left-16" aria-hidden="true" />
        <div className="noise-overlay" aria-hidden="true" />

        <div className="container-default relative z-10">
          <span className="chip chip-primary mb-5 inline-flex">// Case Studies</span>
          <h1 className="mb-5 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-tight">
            Products built at the{' '}
            <span className="gradient-text">intersection of design & code.</span>
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed mb-8">
            Every project below involved full ownership — UX strategy, UI design, and Angular frontend development. All products are responsive-ready and built for real clinical and enterprise users.
          </p>

          {/* Role badges */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {[
              { label: 'UX Strategy', color: 'bg-[rgba(99,102,241,0.1)] text-[var(--color-primary-600)] dark:text-[var(--color-primary-300)] border-[rgba(99,102,241,0.25)]' },
              { label: 'UI Design', color: 'bg-[rgba(139,92,246,0.1)] text-[#7c3aed] dark:text-[#c4b5fd] border-[rgba(139,92,246,0.25)]' },
              { label: 'Angular Frontend Dev', color: 'bg-[rgba(236,72,153,0.1)] text-[var(--color-accent-600)] dark:text-[#f9a8d4] border-[rgba(236,72,153,0.25)]' },
              { label: 'Responsive-Ready', color: 'bg-[rgba(16,185,129,0.1)] text-[var(--color-emerald-500)] border-[rgba(16,185,129,0.25)]' },
            ].map(({ label, color }) => (
              <span key={label} className={`chip border text-xs font-semibold ${color}`}>{label}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Flagship: Unite 3.0 ── */}
      <section className="container-default pb-10 sm:pb-16">
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[rgba(99,102,241,0.2)] bg-[rgba(99,102,241,0.04)]">
          {/* Title bar */}
          <div className="h-1 w-full bg-gradient-to-r from-[var(--color-primary-600)] via-[#8b5cf6] to-[var(--color-accent-500)]" />
          <div className="p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[var(--fg-subtle)] uppercase block mb-1">Flagship Project · Healthcare SaaS (EMR)</span>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight bg-gradient-to-r from-[var(--color-primary-600)] via-[#8b5cf6] to-[var(--color-accent-500)] [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]">
                  Unite 3.0
                </h2>
              </div>
              <span className="chip border border-[rgba(99,102,241,0.25)] bg-[rgba(99,102,241,0.1)] text-[var(--color-primary-600)] dark:text-[var(--color-primary-300)] text-xs font-bold self-start sm:self-center">
                UniteCare Software Solutions
              </span>
            </div>
            <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed mb-8 max-w-3xl">
              The core clinical EMR platform — a full-scale healthcare SaaS product designed for multi-role users including doctors, billing staff, schedulers, and admin. I was responsible for end-to-end UX strategy, UI design, and Angular frontend development across all modules. Every module is responsive-ready.
            </p>

            {/* Sub-module cards */}
            <div className="mb-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--fg-subtle)] mb-4">Modules Designed & Developed</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {unite3Modules.map(({ name, gradient, bg, border, description }) => (
                  <div
                    key={name}
                    className={`group rounded-xl p-5 border ${bg} ${border} relative overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]`}
                  >
                    <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradient} opacity-80`} aria-hidden="true" />
                    <h4 className={`text-sm font-bold mb-2 bg-gradient-to-r ${gradient} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}>
                      {name}
                    </h4>
                    <p className="text-xs text-[var(--fg-muted)] leading-relaxed">{description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Outcomes */}
            <div className="flex flex-wrap gap-4 pt-6 border-t border-[var(--border)]">
              {[
                'Reduced charting time for clinical staff',
                'Unified multi-role UX across 5+ modules',
                'Adopted across UniteCare client installations',
              ].map((o) => (
                <div key={o} className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} strokeWidth={2} className="text-[var(--color-emerald-500)] shrink-0" />
                  <span className="text-xs font-medium text-[var(--fg-muted)]">{o}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Additional Projects ── */}
      <section className="container-default pb-20 sm:pb-32">
        <div className="mb-8 sm:mb-10">
          <span className="chip chip-primary mb-4 inline-flex">// More Projects</span>
          <Typography variant="h2" className="tracking-tight">
            Other <span className="gradient-text">Healthcare & SaaS Work</span>
          </Typography>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {additionalProjects.map(({ id, name, abbr, gradient, bg, border, description }) => (
            <div
              key={id}
              className={`group relative rounded-2xl p-6 border ${bg} ${border} overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]`}
            >
              {/* Top gradient bar */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradient}`} aria-hidden="true" />

              {/* Avatar / abbr */}
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-black mb-4 bg-gradient-to-br ${gradient} shadow-sm`}
              >
                {abbr}
              </div>

              <h3
                className={`text-base font-bold tracking-tight mb-3 bg-gradient-to-r ${gradient} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}
              >
                {name}
              </h3>
              <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{description}</p>

              {/* Role tags */}
              <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap gap-1.5">
                {['UX Design', 'Angular', 'Responsive'].map((tag) => (
                  <span key={tag} className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full border border-[var(--border)] text-[var(--fg-subtle)] bg-[var(--bg)]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <SectionWrapper className="bg-[var(--bg-surface)] border-t border-[var(--border)]">
        <div className="text-center max-w-xl mx-auto py-8 sm:py-12">
          <span className="chip chip-primary mb-5 inline-flex">// Let&apos;s Talk</span>
          <Typography variant="h2" className="mb-5 tracking-tight text-balance">
            Want to see the{' '}
            <span className="gradient-text">full Figma files?</span>
          </Typography>
          <Typography variant="body-lg" muted className="mb-8 text-balance">
            Full wireframe-to-prototype workflows with complete user journey documentation are available under NDA. Let&apos;s schedule a walkthrough.
          </Typography>
          <Button variant="primary" size="lg" id="case-studies-contact-cta">
            <Link href="/contact">Schedule a Walkthrough</Link>
          </Button>
        </div>
      </SectionWrapper>
    </div>
  )
}
