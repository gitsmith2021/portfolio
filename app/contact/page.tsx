import type { Metadata } from 'next'
import { Phone, Mail, Share2, MapPin, ArrowRight } from 'lucide-react'

// LinkedIn inline SVG (brand icon not in Lucide)
function LinkedinIcon({ size = 22, strokeWidth = 1.75 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

// Dribbble inline SVG (brand icon not in Lucide)
function DribbbleIcon({ size = 22, strokeWidth = 1.75 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
      <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
      <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'Contact',
  description: "Get in touch with Smith Immanuel G — Lead UX Designer open to global remote opportunities.",
}

const contacts = [
  {
    id: 'contact-phone',
    Icon: Phone,
    label: 'Phone',
    value: '+91 98847 22295',
    href: 'tel:+919884722295',
    gradient: 'from-[var(--color-primary-500)] to-[#8b5cf6]',
    bg: 'bg-[rgba(99,102,241,0.08)]',
    border: 'border-[rgba(99,102,241,0.2)]',
    iconColor: 'text-[var(--color-primary-500)]',
    iconBg: 'bg-[rgba(99,102,241,0.12)] border-[rgba(99,102,241,0.25)]',
    cta: 'Call now',
  },
  {
    id: 'contact-email',
    Icon: Mail,
    label: 'Email',
    value: 'smith.immanuel@gmail.com',
    href: 'mailto:smith.immanuel@gmail.com',
    gradient: 'from-[#8b5cf6] to-[var(--color-accent-500)]',
    bg: 'bg-[rgba(139,92,246,0.08)]',
    border: 'border-[rgba(139,92,246,0.2)]',
    iconColor: 'text-[#7c3aed]',
    iconBg: 'bg-[rgba(139,92,246,0.12)] border-[rgba(139,92,246,0.25)]',
    cta: 'Send email',
  },
  {
    id: 'contact-linkedin',
    Icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'smith-immanuel-g-68b465360',
    href: 'https://in.linkedin.com/in/smith-immanuel-g-68b465360',
    gradient: 'from-[var(--color-accent-500)] to-[#f97316]',
    bg: 'bg-[rgba(236,72,153,0.08)]',
    border: 'border-[rgba(236,72,153,0.2)]',
    iconColor: 'text-[var(--color-accent-500)]',
    iconBg: 'bg-[rgba(236,72,153,0.12)] border-[rgba(236,72,153,0.25)]',
    cta: 'View profile',
  },
  {
    id: 'contact-dribbble',
    Icon: DribbbleIcon,
    label: 'Dribbble',
    value: 'smith_immanuel',
    href: 'https://dribbble.com/smith_immanuel',
    gradient: 'from-[#f97316] to-[var(--color-amber-500)]',
    bg: 'bg-[rgba(249,115,22,0.08)]',
    border: 'border-[rgba(249,115,22,0.2)]',
    iconColor: 'text-[#f97316]',
    iconBg: 'bg-[rgba(249,115,22,0.12)] border-[rgba(249,115,22,0.25)]',
    cta: 'View work',
  },
]

export default function ContactPage() {
  const isExternal = (href: string) => href.startsWith('http')

  return (
    <div className="bg-[var(--bg)] min-h-[100dvh]">

      {/* ── Header ── */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 pb-14 bg-[var(--bg)]">
        <div className="glow-orb h-[500px] w-[500px] bg-[var(--color-primary-500)] opacity-[0.08] -top-32 -right-32" aria-hidden="true" />
        <div className="glow-orb h-[350px] w-[350px] bg-[var(--color-accent-500)] opacity-[0.06] bottom-0 -left-16" aria-hidden="true" />
        <div className="noise-overlay" aria-hidden="true" />

        <div className="container-default relative z-10 text-center">
          <span className="chip chip-primary mb-5 inline-flex">// Let&apos;s Connect</span>
          <h1 className="mb-5 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-tight">
            Let&apos;s build{' '}
            <span className="gradient-text">meaningful products</span>{' '}
            together.
          </h1>
          <p className="max-w-xl mx-auto text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed">
            I&apos;m open to global remote roles, consulting, and collaboration. Reach out through any of the channels below.
          </p>

          {/* Location badge */}
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-[var(--fg-subtle)]">
            <MapPin size={14} strokeWidth={1.75} className="text-[var(--color-primary-400)]" />
            <span>Coimbatore, India · Open to Remote Worldwide</span>
          </div>
        </div>
      </section>

      {/* ── Contact Cards ── */}
      <section className="container-default pb-20 sm:pb-32">
        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2">
          {contacts.map(({ id, Icon, label, value, href, gradient, bg, border, iconColor, iconBg, cta }) => (
            <a
              key={id}
              id={id}
              href={href}
              target={isExternal(href) ? '_blank' : undefined}
              rel={isExternal(href) ? 'noopener noreferrer' : undefined}
              className={`group relative flex items-start sm:items-center gap-5 p-6 sm:p-8 rounded-2xl border ${bg} ${border} overflow-hidden transition-all duration-300 hover:shadow-[var(--shadow-lg)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-400)]`}
            >
              {/* Gradient top bar */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradient} opacity-70 group-hover:opacity-100 transition-opacity duration-200`} aria-hidden="true" />

              {/* Icon */}
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center ${iconBg} ${iconColor} shrink-0`}>
                <Icon size={22} strokeWidth={1.75} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--fg-subtle)] block mb-1">{label}</span>
                <span className={`text-base sm:text-lg font-semibold block mb-1 truncate bg-gradient-to-r ${gradient} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}>
                  {value}
                </span>
                <span className="text-xs text-[var(--fg-subtle)] group-hover:text-[var(--color-primary-500)] transition-colors duration-200 flex items-center gap-1">
                  {cta}
                  <ArrowRight size={11} strokeWidth={2} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Availability note */}
        <div className="mt-10 sm:mt-14 p-6 sm:p-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] text-center">
          <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
            <span className="font-semibold text-[var(--fg)]">Response time: </span>
            I typically respond within 24 hours. For urgent inquiries, calling or WhatsApp on the number above is the fastest way to reach me.
          </p>
        </div>
      </section>
    </div>
  )
}
