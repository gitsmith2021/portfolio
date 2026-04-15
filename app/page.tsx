import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import StatsStrip from '@/components/sections/StatsStrip'
import SectionWrapper from '@/components/sections/SectionWrapper'
import ProcessFlow from '@/components/sections/ProcessFlow'
import Capabilities from '@/components/sections/Capabilities'
import Card from '@/components/ui/Card'
import Typography from '@/components/ui/Typography'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { Layers2, FlaskConical, CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Smith Immanuel G | Lead UX Designer',
  description: 'Lead UX Designer with 10+ years in healthcare SaaS, design systems, and frontend-aligned product architecture.',
}

const featuredWork = [
  {
    id: 'cs-emr',
    title: 'Healthcare EMR Platform',
    category: 'UX Architecture',
    tag: 'Clinical SaaS',
    tagColor: 'bg-[rgba(99,102,241,0.1)] text-[var(--color-primary-600)] dark:text-[var(--color-primary-300)] border-[rgba(99,102,241,0.25)]',
    gradient: 'from-[rgba(99,102,241,0.12)] to-[rgba(139,92,246,0.06)]',
    description: 'Redesigned complex multi-role clinical workflows (Doctors, Staff, Admin). Reduced charting time and eliminated fragmentation across legacy modules.',
    outcome: 'Reduced patient charting time significantly',
  },
  {
    id: 'cs-design-system',
    title: 'Enterprise Design System',
    category: 'Design Systems',
    tag: 'Figma → Angular',
    tagColor: 'bg-[rgba(139,92,246,0.1)] text-[#7c3aed] dark:text-[#c4b5fd] border-[rgba(139,92,246,0.25)]',
    gradient: 'from-[rgba(139,92,246,0.12)] to-[rgba(236,72,153,0.06)]',
    description: 'Token-based component system across 6 teams. Figma variables mapped 1:1 to Angular/Kendo UI. Developer handoff time reduced by ~60%.',
    outcome: '~60% faster developer handoff',
  },
  {
    id: 'cs-dashboard',
    title: 'Clinical Intelligence Dashboard',
    category: 'Data Visualization',
    tag: 'Analytics',
    tagColor: 'bg-[rgba(236,72,153,0.1)] text-[var(--color-accent-600)] dark:text-[#f9a8d4] border-[rgba(236,72,153,0.25)]',
    gradient: 'from-[rgba(236,72,153,0.10)] to-[rgba(249,115,22,0.05)]',
    description: 'Replaced 40+ hours of manual reporting with an interactive dashboard. Progressive disclosure, spotlight tour, and role-based views.',
    outcome: '85%+ increase in daily active users',
  },
]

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
              Deep dives into{' '}
              <span className="gradient-text">complex challenges</span>
            </Typography>
          </div>
          <Button variant="outline" size="md" id="view-all-work">
            <Link href="/case-studies" className="flex items-center gap-2">
              All Case Studies
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredWork.map(({ id, title, category, tag, tagColor, gradient, description, outcome }) => (
            <Card key={id} variant="default" hoverable className="group bg-[var(--bg-elevated)] flex flex-col">
              <div className={`mb-5 h-40 sm:h-44 rounded-xl bg-gradient-to-br ${gradient} flex flex-col items-center justify-center relative overflow-hidden border border-[var(--border)]`}>
                <span className={`chip ${tagColor} border text-xs mb-2`}>{tag}</span>
                <span className="text-xs font-mono tracking-widest text-[var(--fg-subtle)] uppercase opacity-60">NDA Protected</span>
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--fg-subtle)] mb-2 block">{category}</span>
              <h3 className="text-lg font-semibold text-[var(--fg)] mb-3 tracking-tight leading-snug">{title}</h3>
              <p className="text-sm text-[var(--fg-muted)] leading-relaxed flex-1">{description}</p>
              <div className="mt-5 pt-5 border-t border-[var(--border)] flex items-center gap-2">
                <CheckCircle2 size={13} strokeWidth={2} className="text-[var(--color-emerald-500)] shrink-0" />
                <span className="text-xs font-medium text-[var(--fg-muted)]">{outcome}</span>
              </div>
            </Card>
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
            Open to global remote opportunities and consulting. Let&apos;s discuss what I can bring to your team.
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
