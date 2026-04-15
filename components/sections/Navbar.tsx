'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { slideDown } from '@/lib/animations'

// ─────────────────────────────────────────
//  Nav Links
// ─────────────────────────────────────────
const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/contact', label: 'Contact' },
]

// ─────────────────────────────────────────
//  Dark Mode Hook
// ─────────────────────────────────────────
function useDarkMode() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    // Default = light mode. Only go dark if user explicitly chose it before.
    const stored = localStorage.getItem('theme')
    const isDark = stored === 'dark'
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [])

  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return { dark, toggle }
}

// ─────────────────────────────────────────
//  Component
// ─────────────────────────────────────────
export default function Navbar() {
  const pathname = usePathname()
  const { dark, toggle } = useDarkMode()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <motion.header
      variants={slideDown}
      initial="hidden"
      animate="visible"
      className={[
        'fixed top-0 left-0 right-0 z-50',
        'transition-all duration-300',
        scrolled
          ? 'glass border-b border-[var(--border)] shadow-[var(--shadow-sm)]'
          : 'bg-transparent',
      ].join(' ')}
    >
      <nav
        className="container-default flex items-center justify-between py-4"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-black tracking-tight hover:opacity-80 transition-opacity duration-200 gradient-text"
          aria-label="Home"
        >
          Smith.
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={[
                    'px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200',
                    isActive
                      ? 'bg-gradient-to-r from-[var(--color-primary-600)] via-[var(--color-primary-500)] to-[#8b5cf6] text-white shadow-[0_2px_10px_rgba(99,102,241,0.4)]'
                      : 'text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-surface)]',
                  ].join(' ')}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggle}
            id="dark-mode-toggle"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={[
              'relative w-10 h-10 rounded-xl flex items-center justify-center',
              'text-[var(--fg-muted)] hover:text-[var(--fg)]',
              'hover:bg-[var(--bg-surface)] transition-all duration-200',
              'border border-transparent hover:border-[var(--border)]',
            ].join(' ')}
          >
            <AnimatePresence mode="wait" initial={false}>
              {dark ? (
                <motion.svg
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </motion.svg>
              ) : (
                <motion.svg
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </motion.svg>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            id="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className={[
              'md:hidden w-10 h-10 rounded-xl flex flex-col items-center justify-center gap-[5px]',
              'hover:bg-[var(--bg-surface)] transition-all duration-200',
              'border border-transparent hover:border-[var(--border)]',
            ].join(' ')}
          >
            <span
              className={[
                'block h-0.5 w-5 bg-[var(--fg)] rounded-full transition-all duration-300',
                menuOpen ? 'translate-y-[7px] rotate-45' : '',
              ].join(' ')}
            />
            <span
              className={[
                'block h-0.5 w-5 bg-[var(--fg)] rounded-full transition-all duration-300',
                menuOpen ? 'opacity-0' : '',
              ].join(' ')}
            />
            <span
              className={[
                'block h-0.5 w-5 bg-[var(--fg)] rounded-full transition-all duration-300',
                menuOpen ? '-translate-y-[7px] -rotate-45' : '',
              ].join(' ')}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden glass border-t border-[var(--border)]"
          >
            <ul className="container-default py-4 flex flex-col gap-1" role="list">
              {navLinks.map(({ href, label }) => {
                const isActive = pathname === href
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={[
                        'block px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200',
                        isActive
                          ? 'bg-gradient-to-r from-[var(--color-primary-600)] via-[var(--color-primary-500)] to-[#8b5cf6] text-white shadow-[0_2px_10px_rgba(99,102,241,0.4)]'
                          : 'text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-surface)]',
                      ].join(' ')}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
