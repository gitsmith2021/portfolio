import type { Metadata } from 'next'
import SectionWrapper from '@/components/sections/SectionWrapper'
import Typography from '@/components/ui/Typography'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { Briefcase, Award, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Smith Immanuel G',
  description: 'From frontend developer to Lead UX Designer — 10+ years bridging design and engineering.',
}

const timeline = [
  {
    year: '2020 — Present',
    role: 'Lead UX Designer',
    company: 'UniteCare Software Solutions',
    location: 'Coimbatore, India',
    gradient: 'from-[var(--color-primary-500)] to-[#8b5cf6]',
    bg: 'bg-[rgba(99,102,241,0.06)]',
    border: 'border-[rgba(99,102,241,0.2)]',
    description: 'Spearheading UX architecture for a healthcare SaaS platform. Managing a cross-functional design team, establishing the first token-based component library mapped to Angular/SCSS. Introduced AI-assisted design workflows using Claude and Gemini.',
  },
  {
    year: '2016 — 2020',
    role: 'Senior UI/UX Designer',
    company: 'IT Services Organisation',
    location: 'India',
    gradient: 'from-[#8b5cf6] to-[var(--color-accent-500)]',
    bg: 'bg-[rgba(139,92,246,0.06)]',
    border: 'border-[rgba(139,92,246,0.2)]',
    description: 'Transitioned from development into full UX ownership. Designed dashboards and analytics platforms for B2B enterprise clients. Mentored junior designers and maintained design system consistency across Angular applications.',
  },
  {
    year: '2012 — 2016',
    role: 'UI Designer & Frontend Developer',
    company: 'IT Services Organisation',
    location: 'India',
    gradient: 'from-[var(--color-accent-500)] to-[#f97316]',
    bg: 'bg-[rgba(236,72,153,0.06)]',
    border: 'border-[rgba(236,72,153,0.2)]',
    description: 'Built advanced web interfaces using HTML5, CSS3, SCSS, Angular, Kendo UI, Bootstrap and Material UI. Developed deep understanding of browser rendering and developer handoff best practices.',
  },
  {
    year: '2010 — 2012',
    role: 'Web Designer',
    company: 'Creative / Digital Agency',
    location: 'India',
    gradient: 'from-[#f97316] to-[var(--color-amber-500)]',
    bg: 'bg-[rgba(249,115,22,0.06)]',
    border: 'border-[rgba(249,115,22,0.2)]',
    description: 'Designed web layouts in Photoshop and Illustrator. Converted designs into clean, semantic HTML/CSS templates. Built a strong visual foundation alongside early frontend engineering skills.',
  },
]

const achievements = [
  {
    Icon: Globe,
    iconColor: 'text-[var(--color-primary-500)]',
    iconBg: 'bg-[rgba(99,102,241,0.1)] border-[rgba(99,102,241,0.2)]',
    gradient: 'from-[var(--color-primary-500)] to-[#8b5cf6]',
    title: 'US Client Visit & On-site Workshop',
    description: 'Traveled to the United States to lead an on-site design strategy workshop with key enterprise clients, aligning complex product roadmaps with real end-user clinical needs.',
  },
  {
    Icon: Award,
    iconColor: 'text-[#7c3aed]',
    iconBg: 'bg-[rgba(139,92,246,0.1)] border-[rgba(139,92,246,0.2)]',
    gradient: 'from-[#8b5cf6] to-[var(--color-accent-500)]',
    title: 'Healthcare Design Systems Architect',
    description: 'Architected the organization-wide UI token system, unifying a fragmented 10,000+ line SCSS codebase into a scalable, component-driven library used across all product squads.',
  },
  {
    Icon: Briefcase,
    iconColor: 'text-[var(--color-accent-600)]',
    iconBg: 'bg-[rgba(236,72,153,0.1)] border-[rgba(236,72,153,0.2)]',
    gradient: 'from-[var(--color-accent-500)] to-[#f97316]',
    title: 'Leadership & Team Growth',
    description: 'Promoted to Lead UX Designer after orchestrating a full UI modernization across 6 offshore engineering teams, establishing design governance frameworks adopted organization-wide.',
  },
]

export default function AboutPage() {
  return (
    <div className="bg-[var(--bg)]">
      {/* ── Hero Bio ── */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 pb-16 bg-[var(--bg)]">
        {/* Background orbs */}
        <div className="glow-orb h-[400px] w-[400px] bg-[var(--color-primary-500)] opacity-[0.07] -top-24 -right-24" aria-hidden="true" />
        <div className="glow-orb h-[300px] w-[300px] bg-[var(--color-accent-500)] opacity-[0.05] bottom-0 -left-16" aria-hidden="true" />
        <div className="noise-overlay" aria-hidden="true" />

        <div className="container-default relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
            <div className="flex flex-col gap-5">
              <span className="chip chip-primary self-start">// The Journey</span>
              <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold leading-tight tracking-tight text-balance">
                Design is how it <span className="gradient-text">works</span> — not just how it looks.
              </h1>
              <p className="text-[var(--fg-muted)] leading-relaxed">
                I started my career writing code. As a Web Designer turned Frontend Developer, I spent years translating designs into precise HTML5, CSS3, SCSS, and Angular implementations. That engineering foundation changed how I think about UX.
              </p>
              <p className="text-[var(--fg-muted)] leading-relaxed">
                Over 10+ years, I&apos;ve evolved into a Lead UX Designer who speaks the language of engineering. I design scalable systems, optimize developer handoffs, and architect experiences that align design intent with Angular/SCSS realities.
              </p>
              <p className="text-[var(--fg-muted)] leading-relaxed">
                At UniteCare Software Solutions, I lead healthcare SaaS design — taming complexity across EMR workflows, clinical dashboards, and multi-role user experiences for doctors, admin staff, and patients.
              </p>
              <div className="flex flex-wrap gap-3 mt-2">
                <Button variant="primary" size="md" id="about-resume-download">
                  <a href="/docs/Smith Immanuel G - New Resume.pdf" download className="flex items-center gap-2">
                    Download Resume
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
                  </a>
                </Button>
                <Button variant="outline" size="md">
                  <Link href="/contact">Get in Touch</Link>
                </Button>
              </div>
            </div>

            {/* Abstract Visual */}
            <div className="relative flex items-center justify-center rounded-2xl bg-[var(--bg-surface)] p-8 border border-[var(--border)] overflow-hidden min-h-[280px] sm:min-h-[360px]">
              <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(var(--fg) 1px, transparent 1px), linear-gradient(90deg, var(--fg) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
              <div className="relative z-10 w-full max-w-[260px] flex flex-col gap-4">
                <div className="flex gap-3">
                  <div className="h-10 flex-1 rounded-lg bg-gradient-to-r from-[var(--color-primary-500)] to-[#8b5cf6] opacity-90" />
                  <div className="h-10 w-10 rounded-lg border-2 border-[var(--color-primary-400)] opacity-60" />
                </div>
                <div className="h-px bg-[var(--border)]" />
                <div className="grid grid-cols-3 gap-3">
                  {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} className="h-10 rounded-md border border-[var(--border)] bg-[var(--bg)]" style={{ opacity: 0.3 + i * 0.12, background: `rgba(99,102,241,${0.05 + i * 0.025})` }} />
                  ))}
                </div>
                <div className="h-px bg-[var(--border)]" />
                <div className="h-14 rounded-lg border-2 border-dashed border-[var(--color-primary-300)] dark:border-[var(--color-primary-700)] opacity-40" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Experience Timeline ── */}
      <SectionWrapper className="bg-[var(--bg-surface)] border-t border-[var(--border)]">
        <div className="mb-10 sm:mb-14">
          <span className="chip chip-primary mb-4 inline-flex">// Experience Timeline</span>
          <Typography variant="h2" className="tracking-tight">
            10+ Years of{' '}
            <span className="gradient-text">Continuous Growth</span>
          </Typography>
        </div>

        <div className="max-w-3xl">
          <div className="flex flex-col gap-6">
            {timeline.map(({ year, role, company, location, gradient, bg, border, description }) => (
              <div
                key={year}
                className={`relative rounded-2xl p-6 sm:p-8 border ${bg} ${border} overflow-hidden group transition-all duration-300 hover:shadow-[var(--shadow-md)]`}
              >
                {/* Gradient left border accent */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl bg-gradient-to-b ${gradient}`} aria-hidden="true" />
                <div className="pl-4 sm:pl-6">
                  <span className="text-xs font-mono tracking-widest text-[var(--fg-subtle)] uppercase block mb-2">{year}</span>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                    <h3
                      className={`text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r ${gradient} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}
                    >
                      {role}
                    </h3>
                    <span className="text-xs text-[var(--fg-subtle)] font-medium">{location}</span>
                  </div>
                  <span className="text-sm font-semibold text-[var(--fg)] block mb-3">{company}</span>
                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── Achievements ── */}
      <SectionWrapper className="bg-[var(--bg)] border-t border-[var(--border)]">
        <div className="mb-10 sm:mb-14">
          <span className="chip chip-primary mb-4 inline-flex">// Highlights</span>
          <Typography variant="h2" className="tracking-tight">
            Milestones &amp;{' '}
            <span className="gradient-text">Recognition</span>
          </Typography>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map(({ Icon, iconColor, iconBg, gradient, title, description }) => (
            <div
              key={title}
              className="group p-6 sm:p-7 border border-[var(--border)] rounded-2xl bg-[var(--bg-surface)] hover:border-transparent hover:shadow-[var(--shadow-md)] transition-all duration-300 relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} aria-hidden="true" />
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${iconBg} ${iconColor} mb-4`}>
                <Icon size={20} strokeWidth={1.75} />
              </div>
              <h3 className="font-semibold text-[var(--fg)] mb-2 tracking-tight">{title}</h3>
              <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ── CTA ── */}
      <SectionWrapper className="bg-[var(--bg-surface)] border-t border-[var(--border)]">
        <div className="text-center max-w-xl mx-auto py-8 sm:py-12">
          <Typography variant="h2" className="mb-4 tracking-tight">
            Ready to <span className="gradient-text">collaborate?</span>
          </Typography>
          <Typography variant="body-lg" muted className="mb-8 text-balance">
            I lead teams, architect systems, and build products that scale. Let&apos;s talk about your next challenge.
          </Typography>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button variant="primary" size="lg"><Link href="/contact">Get in Touch</Link></Button>
            <Button variant="outline" size="lg">
              <a href="https://in.linkedin.com/in/smith-immanuel-g-68b465360" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </div>
  )
}
