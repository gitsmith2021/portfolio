import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import StatsStrip from '@/components/sections/StatsStrip'
import SectionWrapper from '@/components/sections/SectionWrapper'
import ProcessFlow from '@/components/sections/ProcessFlow'
import Capabilities from '@/components/sections/Capabilities'
import Typography from '@/components/ui/Typography'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { Layers2, FlaskConical, CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Smith Immanuel G | Lead UX Designer',
  description: 'Lead UX Designer with 14+ years in healthcare SaaS, design systems, and frontend-aligned product architecture.',
}


export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ── Stats ── */}
      <StatsStrip />

      {/* ── Philosophy ── */}
      <SectionWrapper className="bg-[var(--bg)] border-t border-[var(--border)]">
        <div className="grid gap-10 lg:grid-cols-[max-content_1fr] items-start lg:gap-20">
          <div className="flex flex-col gap-2">
            <span className="chip chip-primary whitespace-nowrap">// Philosophy</span>
          </div>
          <div className="flex flex-col gap-8">
            <Typography
              variant="h2"
              className="text-2xl sm:text-3xl xl:text-4xl leading-tight font-semibold tracking-tight text-balance"
            >
              UX is a business driver,{' '}
              <span className="gradient-text">not just visual polish.</span>
            </Typography>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                {
                  Icon: Layers2,
                  iconColor: 'text-[var(--color-primary-500)]',
                  iconBg: 'bg-[rgba(99,102,241,0.1)] border-[rgba(99,102,241,0.2)]',
                  title: 'Systems Over Screens',
                  body: 'Products scale through robust architecture. I build extensible component systems and design tokens that align perfectly with Angular/SCSS engineering.',
                },
                {
                  Icon: FlaskConical,
                  iconColor: 'text-[var(--color-accent-500)]',
                  iconBg: 'bg-[rgba(236,72,153,0.1)] border-[rgba(236,72,153,0.2)]',
                  title: 'Human-Centered & Data-Informed',
                  body: 'Clinical UX demands deep empathy. Every decision is grounded in contextual inquiry, usability sessions, and feedback from doctors and clinical staff.',
                },
              ].map(({ Icon, iconColor, iconBg, title, body }) => (
                <div key={title} className="flex flex-col gap-3 p-5 sm:p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--color-primary-300)] dark:hover:border-[var(--color-primary-700)] transition-colors duration-300">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${iconBg} ${iconColor} shrink-0`}>
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <h3 className="font-semibold text-[var(--fg)] tracking-tight">{title}</h3>
                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Process ── */}
      <ProcessFlow />

      {/* ── Capabilities ── */}
      <Capabilities />

      {/* ── Featured Work ── */}
      <SectionWrapper id="featured-work" className="bg-[var(--bg-surface)]">
        <div className="mb-10 sm:mb-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="chip chip-primary mb-4 inline-flex">// Selected Work</span>
            <Typography variant="h2" className="tracking-tight">
              Products built at the intersection of{' '}
              <span className="gradient-text">design & code.</span>
            </Typography>
          </div>
          <Button variant="outline" size="md" id="view-all-work">
            <Link href="/case-studies" className="flex items-center gap-2">
              All Case Studies
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </Button>
        </div>

        {/* ── Flagship: Unite 3.0 ── */}
        <div className="rounded-2xl overflow-hidden border border-[rgba(99,102,241,0.2)] bg-[rgba(99,102,241,0.04)] mb-5">
          <div className="h-1 w-full bg-gradient-to-r from-[var(--color-primary-600)] via-[#8b5cf6] to-[var(--color-accent-500)]" />

          <div className="p-6 sm:p-9">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[var(--fg-subtle)] uppercase block mb-1">Flagship · Healthcare EMR · UniteCare</span>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-[var(--color-primary-600)] via-[#8b5cf6] to-[var(--color-accent-500)] [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]">
                  Unite 3.0
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:justify-end">
                {['UX Strategy', 'UI Design', 'Angular'].map(t => (
                  <span key={t} className="text-[10px] font-semibold px-2 py-0.5 rounded-full border border-[rgba(99,102,241,0.25)] bg-[rgba(99,102,241,0.08)] text-[var(--color-primary-600)] dark:text-[var(--color-primary-300)]">{t}</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-6 max-w-2xl">
              Architecting a Scalable EMR Ecosystem to Reduce Clinician Cognitive Load by 40%. Led end-to-end UX strategy, system design, and frontend collaboration.
            </p>

            {/* Sub-module chips */}
            <div className="mb-6">
              <span className="text-[10px] uppercase tracking-widest text-[var(--fg-subtle)] font-bold block mb-3">Modules Designed & Developed</span>
              <div className="grid gap-2.5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
                {[
                  { name: 'Doctor Dashboard', g: 'from-[var(--color-primary-500)] to-[#8b5cf6]', bg: 'bg-[rgba(99,102,241,0.08)]', b: 'border-[rgba(99,102,241,0.2)]' },
                  { name: 'Billing Dashboard', g: 'from-[#8b5cf6] to-[var(--color-accent-500)]', bg: 'bg-[rgba(139,92,246,0.08)]', b: 'border-[rgba(139,92,246,0.2)]' },
                  { name: 'Scheduler', g: 'from-[var(--color-accent-500)] to-[#f97316]', bg: 'bg-[rgba(236,72,153,0.08)]', b: 'border-[rgba(236,72,153,0.2)]' },
                  { name: 'Medical Records', g: 'from-[#f97316] to-[var(--color-amber-500)]', bg: 'bg-[rgba(249,115,22,0.08)]', b: 'border-[rgba(249,115,22,0.2)]' },
                  { name: 'Billing Module', g: 'from-[var(--color-amber-500)] to-[var(--color-emerald-500)]', bg: 'bg-[rgba(234,179,8,0.08)]', b: 'border-[rgba(234,179,8,0.2)]' },
                ].map(({ name, g, bg, b }) => (
                  <div key={name} className={`relative rounded-xl p-3 border ${bg} ${b} overflow-hidden`}>
                    <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${g}`} aria-hidden="true" />
                    <span className={`text-xs font-bold bg-gradient-to-r ${g} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}>
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Outcomes */}
            <div className="flex flex-wrap gap-4 pt-5 border-t border-[var(--border)]">
              {[
                '40% Reduction in Click Depth',
                'Zero-Training Adoption',
                '60% fewer UI bugs via Design System',
              ].map((o) => (
                <div key={o} className="flex items-center gap-1.5">
                  <CheckCircle2 size={12} strokeWidth={2} className="text-[var(--color-emerald-500)] shrink-0" />
                  <span className="text-xs font-medium text-[var(--fg-muted)]">{o}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Secondary Projects ── */}
        <div className="grid gap-4 sm:gap-5 sm:grid-cols-3">
          {[
            { abbr: 'UA', name: 'Unite Onboarding Automation', desc: 'Guided step-based onboarding for clinical staff — reducing setup time and support dependency.', g: 'from-[var(--color-primary-500)] to-[#8b5cf6]', bg: 'bg-[rgba(99,102,241,0.06)]', b: 'border-[rgba(99,102,241,0.2)]' },
            { abbr: 'UE', name: 'Unite EClaims', desc: 'WPF to Web — migrated a legacy Windows app to a modern, responsive Angular web platform.', g: 'from-[#8b5cf6] to-[var(--color-accent-500)]', bg: 'bg-[rgba(139,92,246,0.06)]', b: 'border-[rgba(139,92,246,0.2)]' },
            { abbr: 'UH', name: 'Unite Homecare', desc: 'Mobile-first field service app syncing with the core Unite EMR for home care technicians.', g: 'from-[var(--color-emerald-500)] to-[var(--color-primary-500)]', bg: 'bg-[rgba(16,185,129,0.06)]', b: 'border-[rgba(16,185,129,0.2)]' },
          ].map(({ abbr, name, desc, g, bg, b }) => (
            <div key={name} className={`group relative rounded-2xl overflow-hidden border ${bg} ${b} transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]`}>
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${g}`} aria-hidden="true" />
              <div className="p-5">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-black mb-3 bg-gradient-to-br ${g} shadow-sm`}>
                  {abbr}
                </div>
                <h4 className={`text-sm font-bold mb-2 bg-gradient-to-r ${g} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}>
                  {name}
                </h4>
                <p className="text-xs text-[var(--fg-muted)] leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>


      {/* ── CTA ── */}
      <SectionWrapper className="bg-[var(--bg)] relative overflow-hidden border-t border-[var(--border)]">
        <div className="glow-orb h-[400px] w-[400px] bg-[var(--color-primary-500)] opacity-[0.06] -top-32 -right-32" aria-hidden="true" />
        <div className="glow-orb h-[300px] w-[300px] bg-[var(--color-accent-500)] opacity-[0.05] -bottom-16 -left-16" aria-hidden="true" />
        <div className="relative text-center max-w-2xl mx-auto flex flex-col items-center py-8 sm:py-16">
          <Typography variant="h2" className="mb-6 text-3xl sm:text-4xl md:text-5xl tracking-tight text-balance font-bold">
            Let&apos;s build{' '}
            <span className="gradient-text">meaningful, scalable</span>{' '}
            products together.
          </Typography>
          <Typography variant="body-lg" muted className="mb-8 text-balance leading-relaxed">
            Open to global opportunities and consulting. Let&apos;s discuss what I can bring to your team.
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" size="lg" id="home-contact-cta">
              <Link href="/contact">Get in Touch</Link>
            </Button>
            <Button variant="outline" size="lg">
              <a href="https://in.linkedin.com/in/smith-immanuel-g-68b465360" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                View LinkedIn
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" /></svg>
              </a>
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  )
}
