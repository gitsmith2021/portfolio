import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'

// ─────────────────────────────────────────
//  Font
// ─────────────────────────────────────────
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

// ─────────────────────────────────────────
//  Metadata
// ─────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: 'Smith Immanuel G | Lead UX Designer',
    template: '%s | Smith Immanuel G',
  },
  description:
    'Lead UX Designer with 14+ years of experience integrating UX strategy, design systems, and frontend architecture for world-class SaaS products.',
  keywords: ['UX Designer', 'Lead Product Designer', 'Design Systems', 'Frontend', 'Portfolio', 'Healthcare SaaS'],
  authors: [{ name: 'Smith Immanuel G', url: 'https://in.linkedin.com/in/smith-immanuel-g-68b465360' }],
  creator: 'Smith Immanuel G',
  metadataBase: new URL('https://smithimmanuel.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://smithimmanuel.com',
    siteName: 'Smith Immanuel G',
    title: 'Smith Immanuel G | Lead UX Designer',
    description:
      'Lead UX Designer integrating UX strategy, design systems, and frontend architecture.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smith Immanuel G | Lead UX Designer',
    description: 'Lead UX Designer integrating UX strategy, design systems, and frontend architecture.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
  width: 'device-width',
  initialScale: 1,
}

// ─────────────────────────────────────────
//  Root Layout
// ─────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col antialiased" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
