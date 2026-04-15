import Typography from '@/components/ui/Typography'

// ─────────────────────────────────────────
//  Social Links
// ─────────────────────────────────────────
const socialLinks = [
  {
    id: 'footer-linkedin',
    label: 'LinkedIn',
    href: 'https://in.linkedin.com/in/smith-immanuel-g-68b465360',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    id: 'footer-dribbble',
    label: 'Dribbble',
    href: 'https://dribbble.com/smith_immanuel',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308a10.29 10.29 0 0 0 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4a10.161 10.161 0 0 0 6.29 2.166c1.42 0 2.77-.29 4.006-.816zM3.108 17.015c.23-.388 3.09-5.17 8.377-6.873.088-.03.18-.057.27-.082-.17-.39-.357-.78-.55-1.162C6.66 10.646 1.31 10.6 .81 10.596v.25a10.164 10.164 0 0 0 2.298 6.17zm-.637-8.24c.515.002 5.04.059 9.44-1.31a69.43 69.43 0 0 0-3.18-5.05 10.172 10.172 0 0 0-6.26 6.36zm11.17-7.112c.18.26 1.86 2.7 3.17 5.14a19.89 19.89 0 0 0 5.92-1.493 10.187 10.187 0 0 0-9.09-3.647zM20.08 9.9a21.19 21.19 0 0 1-5.72 1.494c.162.348.316.7.458 1.05.05.12.096.24.143.36 3.42-.43 6.82.26 7.15.334a10.207 10.207 0 0 0-2.03-3.238z" />
      </svg>
    ),
  },
]

// ─────────────────────────────────────────
//  Component
// ─────────────────────────────────────────
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="container-default py-12">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
          {/* Brand */}
          <div className="flex flex-col items-center gap-2 sm:items-start text-center sm:text-left">
            <span className="text-lg font-bold">Smith.</span>
            <Typography variant="body-sm" muted>
              Lead UX Designer. Systems, Architecture &amp; Interfaces.
            </Typography>
          </div>

          {/* Social Links */}
          <nav aria-label="Social media links">
            <ul className="flex items-center gap-2" role="list">
              {socialLinks.map(({ id, href, label, icon }) => (
                <li key={id}>
                  <a
                    id={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={[
                      'flex h-10 w-10 items-center justify-center rounded-xl',
                      'text-[var(--fg-muted)] hover:text-[var(--fg)]',
                      'hover:bg-[var(--bg-elevated)]',
                      'border border-transparent hover:border-[var(--border)]',
                      'transition-all duration-200',
                    ].join(' ')}
                  >
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-[var(--border)] flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <Typography variant="caption" muted>
            © {year} Smith Immanuel G. Lead UX Designer, Coimbatore, India.
          </Typography>
          <Typography variant="caption" muted>
            Built with Next.js &amp; Framer Motion
          </Typography>
        </div>
      </div>
    </footer>
  )
}
