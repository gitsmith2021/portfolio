import type { Metadata } from 'next'
import SectionWrapper from '@/components/sections/SectionWrapper'
import Typography from '@/components/ui/Typography'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { CheckCircle2, Puzzle, ArrowRight, Target, Settings, Brain, Stethoscope, CreditCard, Calendar, FileText, BarChart3, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Real projects by Smith Immanuel G — UX Strategy, UI Design and Angular frontend development across healthcare SaaS products.',
}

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
      <section className="container-default pb-16 sm:pb-24">
        <div className="rounded-2xl sm:rounded-3xl border border-[rgba(99,102,241,0.2)] bg-[rgba(99,102,241,0.02)] relative">
          {/* Title bar */}
          <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl sm:rounded-t-3xl bg-gradient-to-r from-[var(--color-primary-600)] via-[#8b5cf6] to-[var(--color-accent-500)]" />
          
          <div className="p-6 sm:p-10 lg:p-14">
            <div className="mb-10 sm:mb-16">
              <span className="text-xs sm:text-sm font-mono tracking-widest text-[var(--fg-subtle)] uppercase block mb-3">Healthcare SaaS (EMR) Case Study</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-[var(--color-primary-600)] via-[#8b5cf6] to-[var(--color-accent-500)] [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent] mb-6 text-balance leading-tight">
                Unite 3.0 — Designing a Scalable EMR System for Multi-Role Clinical Workflows
              </h2>

              <div className="flex flex-wrap gap-3">
                <span className="chip border border-[rgba(99,102,241,0.25)] bg-[rgba(99,102,241,0.1)] text-[var(--color-primary-600)] dark:text-[var(--color-primary-300)] text-xs font-bold">UniteCare Software Solutions</span>
                <span className="chip border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--fg-muted)] text-xs font-bold">Lead Product Designer</span>
              </div>
            </div>

            {/* Main Placeholder Image */}
            <div className="w-full aspect-[16/9] bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl flex flex-col items-center justify-center text-[var(--fg-subtle)] mb-12 sm:mb-16 shadow-sm overflow-hidden relative group">
              <svg className="w-10 h-10 mb-3 opacity-50 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              <span className="text-sm font-medium tracking-wide">Add Hero Platform Screenshot Here</span>
            </div>

            {/* Case Study Content Wrapper */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10 lg:gap-16">
              
              <div className="space-y-12 sm:space-y-16">
                
                {/* Problem & Objectives */}
                <div className="space-y-8 sm:space-y-12">
                  <section>
                    <h3 className="text-xl font-bold tracking-tight text-[var(--fg)] mb-4 flex items-center gap-2"><Puzzle className="w-5 h-5 text-[var(--color-primary-500)]" /> The Problem</h3>
                    <div className="prose prose-invert max-w-none text-[var(--fg-muted)] text-sm sm:text-base leading-relaxed">
                      <p>
                        UniteCare&apos;s EMR platform needed to support multiple clinical roles—doctors, billing staff, schedulers, and administrators—each with distinct workflows and priorities.
                      </p>
                      <p className="mt-4 mb-2">However, the system faced:</p>
                      <ul className="list-disc pl-5 space-y-2 mb-6">
                        <li>Fragmented user experiences across modules</li>
                        <li>High cognitive load for clinicians during consultations</li>
                        <li>Inefficient navigation between patient data, billing, and scheduling</li>
                        <li>Lack of consistency across UI patterns</li>
                      </ul>
                      
                      <div className="p-5 rounded-xl border border-[rgba(239,68,68,0.2)] bg-[rgba(239,68,68,0.05)] text-[var(--fg)]">
                        <p className="font-bold text-red-400 mb-3 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Result:</p>
                        <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--fg-muted)]">
                          <li>Slower workflows</li>
                          <li>Increased training effort</li>
                          <li>Higher chances of user error in critical clinical tasks</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-xl font-bold tracking-tight text-[var(--fg)] mb-4 flex items-center gap-2"><Target className="w-5 h-5 text-[var(--color-primary-500)]" /> Objective</h3>
                    <p className="text-sm sm:text-base text-[var(--fg-muted)] mb-4">Design a unified, scalable UX system that:</p>
                    <ul className="space-y-3 text-sm sm:text-base text-[var(--fg-muted)]">
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-[var(--color-primary-500)] shrink-0 mt-0.5"/> <div><strong className="text-[var(--fg)]">Supports multi-role workflows</strong> seamlessly</div></li>
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-[var(--color-primary-500)] shrink-0 mt-0.5"/> <div><strong className="text-[var(--fg)]">Reduces cognitive load</strong> during high-pressure clinical usage</div></li>
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-[var(--color-primary-500)] shrink-0 mt-0.5"/> <div><strong className="text-[var(--fg)]">Standardizes UI patterns</strong> across modules</div></li>
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-[var(--color-primary-500)] shrink-0 mt-0.5"/> <div><strong className="text-[var(--fg)]">Enables faster development</strong> through reusable components</div></li>
                    </ul>
                  </section>
                </div>

                {/* Constraints & Approach */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)]">
                  <h3 className="text-xl font-bold tracking-tight text-[var(--fg)] mb-6 flex items-center gap-2"><Settings className="w-5 h-5 text-[var(--color-primary-500)]" /> Constraints</h3>
                  <ul className="space-y-3 text-sm text-[var(--fg-muted)] leading-relaxed mb-6">
                    <li><strong className="text-[var(--fg)]">Legacy Architecture:</strong> Angular-based architecture</li>
                    <li><strong className="text-[var(--fg)]">Diverse Users:</strong> Multiple user personas with conflicting needs</li>
                    <li><strong className="text-[var(--fg)]">High Stakes:</strong> Real-time clinical usage (no tolerance for delays/confusion)</li>
                    <li><strong className="text-[var(--fg)]">Cross-device:</strong> Need for responsive design across devices</li>
                  </ul>
                  <div className="p-4 rounded-xl border border-[var(--color-primary-500)]/20 bg-[var(--color-primary-500)]/5 text-[var(--fg)] font-medium text-sm">
                    <p className="mb-1 flex items-center gap-2"><ArrowRight className="w-4 h-4 text-[var(--color-primary-500)] shrink-0" /> This was not a redesign.</p>
                    <p className="flex items-center gap-2"><ArrowRight className="w-4 h-4 text-[var(--color-primary-500)] shrink-0" /> This was system restructuring under constraints.</p>
                  </div>
                </div>

                <section>
                  <h3 className="text-xl font-bold tracking-tight text-[var(--fg)] mb-8 flex items-center gap-2"><Brain className="w-5 h-5 text-[var(--color-primary-500)]" /> Approach</h3>
                  <div className="space-y-10">
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[rgba(99,102,241,0.1)] text-[var(--color-primary-500)] flex items-center justify-center font-bold text-sm shrink-0 border border-[rgba(99,102,241,0.2)]">1</div>
                      <div>
                        <h4 className="text-base font-bold text-[var(--fg)] mb-2">User & Workflow Mapping</h4>
                        <p className="text-sm text-[var(--fg-muted)] mb-2">Mapped end-to-end journeys for:</p>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--fg-muted)] mb-4">
                          <li>Doctors (consultation flow)</li>
                          <li>Billing staff (transaction flow)</li>
                          <li>Admins (system overview)</li>
                        </ul>
                        <p className="text-sm text-[var(--fg-muted)] mb-2">Identified friction points:</p>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--fg-muted)]">
                          <li>Repetitive navigation</li>
                          <li>Context switching between modules</li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[rgba(99,102,241,0.1)] text-[var(--color-primary-500)] flex items-center justify-center font-bold text-sm shrink-0 border border-[rgba(99,102,241,0.2)]">2</div>
                      <div>
                        <h4 className="text-base font-bold text-[var(--fg)] mb-2">Information Architecture Redesign</h4>
                        <p className="text-sm text-[var(--fg-muted)] mb-2">Reorganized data into:</p>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--fg-muted)] mb-4">
                          <li>Context-aware layouts</li>
                          <li>Role-based visibility</li>
                        </ul>
                        <div className="bg-[var(--bg-surface)] p-4 rounded-xl border border-[var(--border)] text-sm">
                          <p className="font-bold text-[var(--color-primary-500)] mb-2 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Example:</p>
                          <ul className="space-y-1 text-[var(--fg-muted)]">
                            <li><strong className="text-[var(--fg)]">Doctors</strong> → Patient-first view</li>
                            <li><strong className="text-[var(--fg)]">Billing</strong> → Transaction-first view</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[rgba(99,102,241,0.1)] text-[var(--color-primary-500)] flex items-center justify-center font-bold text-sm shrink-0 border border-[rgba(99,102,241,0.2)]">3</div>
                      <div>
                        <h4 className="text-base font-bold text-[var(--fg)] mb-2">Design System Creation</h4>
                        <p className="text-sm text-[var(--fg-muted)] mb-2">Built a scalable design system with:</p>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--fg-muted)] mb-4">
                          <li>Reusable components</li>
                          <li>Token-based styling</li>
                          <li>Consistent interaction patterns</li>
                        </ul>
                        <div className="bg-[var(--bg-surface)] p-4 rounded-xl border border-[var(--border)] text-sm">
                          <p className="font-bold text-[var(--color-emerald-500)] mb-2 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Result:</p>
                          <ul className="list-disc pl-4 space-y-1 text-[var(--fg-muted)]">
                            <li>Faster design → dev handoff</li>
                            <li>Reduced UI inconsistencies</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[rgba(99,102,241,0.1)] text-[var(--color-primary-500)] flex items-center justify-center font-bold text-sm shrink-0 border border-[rgba(99,102,241,0.2)]">4</div>
                      <div className="w-full">
                        <h4 className="text-base font-bold text-[var(--fg)] mb-4">Module-Level Optimization</h4>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
                            <h5 className="font-bold text-sm text-[var(--fg)] mb-3 flex items-center gap-2"><Stethoscope className="w-4 h-4 text-[var(--color-primary-500)]" /> Doctor Dashboard</h5>
                            <ul className="list-disc pl-4 text-xs text-[var(--fg-muted)] space-y-2">
                              <li>Unified patient data, vitals, alerts in one view</li>
                              <li>Reduced need for navigation during consultations</li>
                            </ul>
                          </div>
                          <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
                            <h5 className="font-bold text-sm text-[var(--fg)] mb-3 flex items-center gap-2"><CreditCard className="w-4 h-4 text-[#8b5cf6]" /> Billing Dashboard</h5>
                            <ul className="list-disc pl-4 text-xs text-[var(--fg-muted)] space-y-2">
                              <li>Introduced analytics-driven summaries</li>
                              <li>Enabled drill-down workflows for transactions</li>
                            </ul>
                          </div>
                          <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
                            <h5 className="font-bold text-sm text-[var(--fg)] mb-3 flex items-center gap-2"><Calendar className="w-4 h-4 text-[var(--color-accent-500)]" /> Scheduler</h5>
                            <ul className="list-disc pl-4 text-xs text-[var(--fg-muted)] space-y-2">
                              <li>Designed multi-resource scheduling system</li>
                              <li>Handled complex clinic workflows with clarity</li>
                            </ul>
                          </div>
                          <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
                            <h5 className="font-bold text-sm text-[var(--fg)] mb-3 flex items-center gap-2"><FileText className="w-4 h-4 text-[var(--color-emerald-500)]" /> Medical Records</h5>
                            <ul className="list-disc pl-4 text-xs text-[var(--fg-muted)] space-y-2">
                              <li>Consolidated patient history into a single timeline</li>
                              <li>Optimized for quick access during consultations</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Secondary Placeholder Images Grid */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="w-full aspect-video bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl flex flex-col items-center justify-center text-[var(--fg-subtle)] shadow-sm group">
                    <svg className="w-6 h-6 mb-2 opacity-50 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    <span className="text-xs font-medium">Add Module Screenshot</span>
                  </div>
                  <div className="w-full aspect-video bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl flex flex-col items-center justify-center text-[var(--fg-subtle)] shadow-sm group">
                    <svg className="w-6 h-6 mb-2 opacity-50 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    <span className="text-xs font-medium">Add System Diagram Screenshot</span>
                  </div>
                </div>


              </div>

              {/* Sidebar: Impact & Role */}
              <div className="space-y-8 lg:sticky lg:top-32 lg:self-start">
                
                {/* Impact Metrics */}
                <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] shadow-sm">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--fg-subtle)] mb-5 flex items-center gap-2"><BarChart3 className="w-4 h-4 text-[var(--color-primary-500)]" /> Impact</h3>
                  <div className="space-y-5">
                    <div>
                      <div className="text-3xl font-black text-[var(--color-primary-500)] tracking-tight mb-1">~25-30%</div>
                      <div className="text-sm font-bold text-[var(--fg)]">Reduced Navigation Time</div>
                      <div className="text-xs text-[var(--fg-muted)] mt-1">Reduced clinician navigation time.</div>
                    </div>
                    <div className="h-px w-full bg-[var(--border)]"></div>
                    <div>
                      <div className="text-3xl font-black text-[#8b5cf6] tracking-tight mb-1">5+</div>
                      <div className="text-sm font-bold text-[var(--fg)]">Modules Improved</div>
                      <div className="text-xs text-[var(--fg-muted)] mt-1">Improved task completion efficiency.</div>
                    </div>
                    <div className="h-px w-full bg-[var(--border)]"></div>
                    <div>
                      <div className="text-xl font-black text-[var(--color-emerald-500)] tracking-tight mb-1">100%</div>
                      <div className="text-sm font-bold text-[var(--fg)]">Unified UX</div>
                      <div className="text-xs text-[var(--fg-muted)] mt-1">Across all major EMR workflows.</div>
                    </div>
                    <div className="h-px w-full bg-[var(--border)]"></div>
                    <div>
                      <div className="text-xl font-black text-[var(--color-accent-500)] tracking-tight mb-1">Multiple</div>
                      <div className="text-sm font-bold text-[var(--fg)]">Deployments</div>
                      <div className="text-xs text-[var(--fg-muted)] mt-1">Adopted across multiple UniteCare setups.</div>
                    </div>
                  </div>
                </div>

                {/* My Role */}
                <div className="p-6 rounded-2xl bg-[rgba(99,102,241,0.03)] border border-[rgba(99,102,241,0.15)] shadow-sm">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--fg-subtle)] mb-4 flex items-center gap-2"><Users className="w-4 h-4 text-[var(--color-primary-500)]" /> My Role</h3>
                  <ul className="space-y-3 text-sm text-[var(--fg-muted)]">
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-primary-500)] font-bold mt-0.5">•</span>
                      <span>Led end-to-end UX strategy and execution</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-primary-500)] font-bold mt-0.5">•</span>
                      <span>Defined design system and UI architecture</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-primary-500)] font-bold mt-0.5">•</span>
                      <span>Collaborated closely with Angular developers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--color-primary-500)] font-bold mt-0.5">•</span>
                      <span>Ensured design feasibility and implementation quality</span>
                    </li>
                  </ul>
                </div>

              </div>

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
              className={`group relative rounded-2xl overflow-hidden border ${bg} ${border} transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]`}
            >
              {/* Top gradient bar */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradient}`} aria-hidden="true" />

              <div className="p-5">
                {/* Avatar / abbr */}
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-white text-xs font-black mb-3 bg-gradient-to-br ${gradient} shadow-sm`}
                >
                  {abbr}
                </div>

                <h3
                  className={`text-base font-bold tracking-tight mb-2 bg-gradient-to-r ${gradient} [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent]`}
                >
                  {name}
                </h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{description}</p>

                {/* Role tags */}
                <div className="mt-4 pt-4 border-t border-[var(--border)] flex flex-wrap gap-1.5">
                  {['UX Design', 'Angular', 'Responsive'].map((tag) => (
                    <span key={tag} className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full border border-[var(--border)] text-[var(--fg-subtle)] bg-[var(--bg)]">
                      {tag}
                    </span>
                  ))}
                </div>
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
