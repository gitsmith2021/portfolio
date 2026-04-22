import type { Metadata } from 'next'
import SectionWrapper from '@/components/sections/SectionWrapper'
import Typography from '@/components/ui/Typography'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { Briefcase, Award, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Smith Immanuel G',
  description: 'From frontend developer to Lead UX Designer — 14+ years bridging design and engineering in healthcare and enterprise SaaS.',
}

// ─────────────────────────────────────────
//  Real Career Timeline
// ─────────────────────────────────────────
const timeline = [
  {
    year: 'Jan 2024 — Present',
    role: 'Lead UX Designer',
    company: 'UniteCare Software Solutions Pvt Ltd.',
    location: 'Coimbatore, Tamil Nadu',
    domain: 'Healthcare SaaS',
    gradient: 'from-[var(--color-primary-500)] to-[#8b5cf6]',
    bg: 'bg-[rgba(99,102,241,0.06)]',
    border: 'border-[rgba(99,102,241,0.2)]',
    description:
      'Spearheading end-to-end UX architecture for a clinical healthcare SaaS platform. Leading a cross-functional design team, establishing the first token-based component library mapped directly to Angular/SCSS. Driving AI-assisted design workflows using Claude and Gemini for rapid ideation and documentation.',
  },
  {
    year: 'Nov 2021 — Dec 2023',
    role: 'Senior UX Designer & Front-End Developer',
    company: 'UniteCare Software Solutions Pvt Ltd.',
    location: 'Coimbatore, Tamil Nadu',
    domain: 'Healthcare SaaS',
    gradient: 'from-[#8b5cf6] to-[var(--color-accent-500)]',
    bg: 'bg-[rgba(139,92,246,0.06)]',
    border: 'border-[rgba(139,92,246,0.2)]',
    description:
      'Led UX design and frontend development for EMR workflows, doctor dashboards, and patient management systems. Built reusable Angular/SCSS component libraries, maintained consistency across product modules, and conducted regular usability testing with clinical staff.',
  },
  {
    year: 'Aug 2019 — Nov 2021',
    role: 'Freelance UI/UX Designer & Frontend Developer',
    company: 'Self-Employed',
    location: 'Remote',
    domain: 'Multi-domain',
    gradient: 'from-[var(--color-accent-500)] to-[#f97316]',
    bg: 'bg-[rgba(236,72,153,0.06)]',
    border: 'border-[rgba(236,72,153,0.2)]',
    description:
      'Designed and developed end-to-end digital products for a diverse range of clients — from startups to established SMEs. Delivered UI/UX design, responsive frontend development, and brand identity projects independently, managing full project lifecycles.',
  },
  {
    year: 'Jul 2014 — Aug 2019',
    role: 'Senior UI/UX Designer & Developer',
    company: 'Connected Ventures Technology Pvt. Ltd.',
    location: 'Coimbatore, Tamil Nadu',
    domain: 'Enterprise SaaS',
    gradient: 'from-[#f97316] to-[var(--color-amber-500)]',
    bg: 'bg-[rgba(249,115,22,0.06)]',
    border: 'border-[rgba(249,115,22,0.2)]',
    description:
      'Senior designer and developer crafting interfaces for enterprise B2B SaaS products. Owned multiple product modules from wireframe to production — coordinating closely with engineering leads and product managers to ship scalable, consistent experiences.',
  },
  {
    year: 'Sep 2012 — Jul 2014',
    role: 'Front-End Developer & UI/UX Designer',
    company: 'Connected Ventures Technology Pvt. Ltd.',
    location: 'Coimbatore, Tamil Nadu',
    domain: 'Enterprise SaaS',
    gradient: 'from-[var(--color-amber-500)] to-[var(--color-emerald-500)]',
    bg: 'bg-[rgba(234,179,8,0.06)]',
    border: 'border-[rgba(234,179,8,0.2)]',
    description:
      'Built and maintained enterprise web application interfaces using HTML5, CSS3, SCSS, and JavaScript. Translated design specifications into pixel-accurate responsive UIs and contributed to early design system foundations within Angular-based applications.',
  },
  {
    year: 'Sep 2010 — Jul 2012',
    role: 'Web Designer & Developer',
    company: 'Sprintfire Technologies',
    location: 'Coimbatore, Tamil Nadu',
    domain: 'Web & Digital',
    gradient: 'from-[var(--color-emerald-500)] to-[var(--color-primary-500)]',
    bg: 'bg-[rgba(16,185,129,0.06)]',
    border: 'border-[rgba(16,185,129,0.2)]',
    description:
      'Started the design and development career at Sprintfire Technologies. Designed web layouts in Photoshop and Illustrator, converted them into clean semantic HTML/CSS templates, and built a strong foundation in visual design combined with practical frontend engineering skills.',
  },
]

// ─────────────────────────────────────────
//  Achievements
// ─────────────────────────────────────────
const achievements = [
  {
    Icon: Globe,
    iconColor: 'text-[var(--color-primary-500)]',
    iconBg: 'bg-[rgba(99,102,241,0.1)] border-[rgba(99,102,241,0.2)]',
    gradient: 'from-[var(--color-primary-500)] to-[#8b5cf6]',
    title: 'US Client Visit & On-site Workshop',
    description:
      'Traveled to the United States to lead an on-site design strategy workshop with key enterprise clients, aligning complex product roadmaps with real-world clinical needs.',
  },
  {
    Icon: Award,
    iconColor: 'text-[#7c3aed]',
    iconBg: 'bg-[rgba(139,92,246,0.1)] border-[rgba(139,92,246,0.2)]',
    gradient: 'from-[#8b5cf6] to-[var(--color-accent-500)]',
    title: 'Healthcare Design Systems Architecture',
    description:
      'Architected the organization-wide UI token system, unifying a fragmented 10,000+ line SCSS codebase into a scalable, component-driven library used across all product teams.',
  },
  {
    Icon: Briefcase,
    iconColor: 'text-[var(--color-accent-600)]',
    iconBg: 'bg-[rgba(236,72,153,0.1)] border-[rgba(236,72,153,0.2)]',
    gradient: 'from-[var(--color-accent-500)] to-[#f97316]',
    title: 'AI-First Design Workflows',
    description:
      'Pioneered the adoption of AI-assisted workflows using Claude and Gemini within the product design process — reducing iteration cycles for documentation, UX copy, and rapid prototyping.',
  },
]

export default function AboutPage() {
  return (
    <div className="bg-[var(--bg)]">

      {/* ── Hero Bio ── */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 pb-16 bg-[var(--bg)]">
        <div className="glow-orb h-[400px] w-[400px] bg-[var(--color-primary-500)] opacity-[0.07] -top-24 -right-24" aria-hidden="true" />
        <div className="glow-orb h-[300px] w-[300px] bg-[var(--color-accent-500)] opacity-[0.05] bottom-0 -left-16" aria-hidden="true" />
        <div className="noise-overlay" aria-hidden="true" />

        <div className="container-default relative z-10">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-24 items-start">
            <div className="flex flex-col gap-5">
              <span className="chip chip-primary self-start">// The Journey</span>
              <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold leading-tight tracking-tight text-balance">
                Design is how it{' '}
                <span className="gradient-text">works</span> — not just how it looks.
              </h1>
              <p className="text-[var(--fg-muted)] leading-relaxed text-sm sm:text-base">
                I started my career writing code. As a Web Designer turned Frontend Developer, I spent years translating designs into precise HTML5, CSS3, SCSS, and Angular implementations. That engineering foundation changed how I approach UX fundamentally.
              </p>
              <p className="text-[var(--fg-muted)] leading-relaxed text-sm sm:text-base">
                Over 14+ years, I&apos;ve evolved into a Lead UX Designer who speaks the language of engineering. I don&apos;t just hand over Figma files — I design scalable systems, optimize developer handoffs, and architect experiences that align with real Angular/SCSS production constraints.
              </p>
              <p className="text-[var(--fg-muted)] leading-relaxed text-sm sm:text-base">
                At UniteCare Software Solutions, I lead healthcare SaaS design — taming the complexity of EMR workflows, clinical dashboards, automated consent systems, and multi-role user experiences for doctors, admin staff, and patients.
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

            {/* Abstract Design Process Visual */}
            <div className="relative hidden lg:block">
              {/* Glow */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[var(--color-primary-500)] via-[#8b5cf6] to-[var(--color-accent-500)] opacity-15 blur-2xl" />
              {/* Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-[rgba(99,102,241,0.25)] shadow-[0_24px_64px_rgba(99,102,241,0.15)] bg-[var(--bg-surface)] p-6">
                {/* Abstract colored bars representing a wireframe/design */}
                <div className="flex flex-col gap-3">
                  <div className="flex gap-3">
                    <div className="h-7 flex-1 rounded-lg bg-gradient-to-r from-[var(--color-primary-400)] to-[var(--color-primary-500)] opacity-70" />
                    <div className="h-7 w-16 rounded-lg bg-[var(--border)]" />
                  </div>
                  <div className="flex gap-2 mt-1">
                    <div className="h-20 flex-1 rounded-lg bg-gradient-to-br from-[var(--color-primary-100)] to-[var(--color-primary-200)] dark:from-[var(--color-primary-900)] dark:to-[var(--color-primary-800)]" />
                    <div className="h-20 flex-1 rounded-lg bg-gradient-to-br from-[rgba(139,92,246,0.12)] to-[rgba(139,92,246,0.22)]" />
                  </div>
                  <div className="flex gap-3">
                    <div className="h-5 w-20 rounded-md bg-gradient-to-r from-[#8b5cf6] to-[var(--color-accent-400)] opacity-50" />
                    <div className="h-5 flex-1 rounded-md bg-[var(--border)] opacity-40" />
                  </div>
                  <div className="flex gap-2">
                    <div className="h-14 flex-[2] rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)]" />
                    <div className="h-14 flex-1 rounded-lg bg-gradient-to-b from-[rgba(236,72,153,0.08)] to-[rgba(236,72,153,0.15)] border border-[rgba(236,72,153,0.12)]" />
                  </div>
                  <div className="flex gap-3">
                    <div className="h-4 w-14 rounded-md bg-[var(--color-emerald-400)] opacity-35" />
                    <div className="h-4 w-24 rounded-md bg-[var(--border)] opacity-35" />
                    <div className="h-4 flex-1 rounded-md bg-[var(--border)] opacity-25" />
                  </div>
                </div>
              </div>
              {/* Floating chip */}
              <div className="absolute -bottom-3 -right-3 bg-[var(--bg-surface)] border border-[rgba(99,102,241,0.25)] rounded-xl px-3 py-2 shadow-[var(--shadow-md)] flex items-center gap-2">
                <span className="text-xs font-semibold text-[var(--fg)]">Figma → Angular/SCSS</span>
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
            14+ Years of{' '}
            <span className="gradient-text">Continuous Growth</span>
          </Typography>
        </div>

        <div className="max-w-4xl flex flex-col gap-5">
          {timeline.map(({ year, role, company, location, domain, gradient, bg, border, description }) => (
            <div
              key={year}
              className={`relative rounded-2xl border ${bg} ${border} overflow-hidden group transition-all duration-300 hover:shadow-[var(--shadow-md)]`}
            >
              {/* Left gradient accent bar */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${gradient}`} aria-hidden="true" />

              <div className="pl-5 sm:pl-7 pr-5 sm:pr-7 py-5 sm:py-7">
                {/* Top row */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div className="flex flex-col gap-1">
                    <h3
                      className={`text-base sm:text-lg font-bold tracking-tight bg-gradient-to-r ${gradient} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}
                    >
                      {role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-sm font-semibold text-[var(--fg)]">{company}</span>
                      {company !== 'Self-Employed' && (
                        <>
                          <span className="text-[var(--fg-subtle)] text-xs">·</span>
                          <span className="text-xs text-[var(--fg-subtle)]">{location}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                    <span className="text-[10px] font-mono tracking-widest text-[var(--fg-subtle)] uppercase whitespace-nowrap">{year}</span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-gradient-to-r ${gradient} opacity-80`}
                      style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
                    >
                      {domain}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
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
              <h3 className="font-semibold text-[var(--fg)] mb-2 tracking-tight text-sm sm:text-base">{title}</h3>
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
