'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Rocket,
  Building2,
  Store,
  Utensils,
  Briefcase,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  AlertCircle,
} from 'lucide-react';

const industries = [
  {
    num: '01',
    name: 'Startups',
    tag: 'Early-Stage & Scaling',
    icon: Rocket,
    overview:
      'Early-stage ventures and growing startups need clean financial records and cost visibility from day one without hiring a full in-house finance team.',
    challenges: [
      'Tracking early operating expenses and cash burn clearly',
      'Avoiding messy spreadsheets as transactions grow',
      'Maintaining structured records ready for founder or investor reviews',
    ],
    support: [
      'Structured bookkeeping and expense categorization',
      'Cloud accounting setup and organized digital records',
      'Clear monthly summaries and management insights',
    ],
    ctaLabel: 'Startups Consultation',
  },
  {
    num: '02',
    name: 'SMEs',
    tag: 'Established Operations',
    icon: Building2,
    overview:
      'Small and Medium Enterprises across Sri Lanka require consistent monthly accounting, dependable payroll calculations, and structured reporting to scale smoothly.',
    challenges: [
      'Managing monthly transaction volume and reconciliations on time',
      'Keeping employee salary records and monthly reports organized',
      'Gaining visibility into profitability and budget performance',
    ],
    support: [
      'Ongoing bookkeeping, payroll support, and financial reporting',
      'Profit & Loss, Balance Sheet, and Cash Flow visibility',
      'Monthly management accounts for operational decisions',
    ],
    ctaLabel: 'SMEs Consultation',
  },
  {
    num: '03',
    name: 'Retail Businesses',
    tag: 'Shops & Multi-Channel',
    icon: Store,
    overview:
      'Retail shops and multi-channel sellers deal with frequent daily sales, supplier payments, and ongoing expense tracking that require disciplined record keeping.',
    challenges: [
      'Keeping daily sales and purchase records accurate and up to date',
      'Tracking supplier bills and operating costs across periods',
      'Understanding net margins beyond top-line sales',
    ],
    support: [
      'Consistent income, expense, and transaction recording',
      'Structured financial summaries and cash flow tracking',
      'Cloud record accessibility for multi-location oversight',
    ],
    ctaLabel: 'Retail Consultation',
  },
  {
    num: '04',
    name: 'Hospitality Businesses',
    tag: 'Hotels, Cafes & Tourism',
    icon: Utensils,
    overview:
      'Hotels, cafes, guesthouses, and tourism operators experience seasonal demand shifts and frequent vendor/staff expenses that benefit from clear monthly tracking.',
    challenges: [
      'Managing seasonal revenue fluctuations and cash flow timing',
      'Tracking vendor payables, supplies, and staff payroll smoothly',
      'Monitoring monthly operating costs against performance',
    ],
    support: [
      'Organized bookkeeping and cash flow reporting',
      'Payroll calculation and record support for staff teams',
      'Periodic performance summaries and budget monitoring',
    ],
    ctaLabel: 'Hospitality Consultation',
  },
  {
    num: '05',
    name: 'Professional Service Providers',
    tag: 'Agencies & Consultancies',
    icon: Briefcase,
    overview:
      'Agencies, consultancies, studios, and advisory teams focus on client delivery—where clean invoicing, expense tracking, and monthly reporting keep operations sharp.',
    challenges: [
      'Separating client billing, retainers, and team/operating expenses',
      'Maintaining clear monthly profit and cash flow visibility',
      'Reducing administrative time spent on manual accounting tasks',
    ],
    support: [
      'Reliable bookkeeping and structured financial reporting',
      'Payroll processing support for growing service teams',
      'Monthly management accounts and cloud workflow support',
    ],
    ctaLabel: 'Service Providers Consultation',
  },
];

export default function IndustriesPage() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = industries[selectedIdx] ?? industries[0];
  const ActiveIcon = current.icon;

  return (
    <div className="relative pb-24 overflow-x-clip font-[family-name:var(--font-jakarta)]">
      {/* Blurred Small & Big Moving Action Circles Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      >
        <div
          style={{ animationDelay: '0s' }}
          className="animate-orb-large absolute -top-16 -left-16 w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-[var(--color-accent)]/14 blur-3xl"
        />
        <div
          style={{ animationDelay: '4s' }}
          className="animate-orb-large absolute top-[45%] -right-20 w-80 h-80 sm:w-[26rem] sm:h-[26rem] rounded-full bg-[var(--color-secondary)]/14 blur-3xl"
        />
        <div
          style={{ animationDelay: '2s' }}
          className="animate-orb-small absolute top-36 right-[24%] w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[var(--color-accent)]/20 blur-2xl"
        />
        <div
          style={{ animationDelay: '5s' }}
          className="animate-orb-small absolute bottom-28 left-[14%] w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[var(--color-secondary)]/20 blur-2xl"
        />
      </div>

      {/* 1. CENTERED EDITORIAL HERO (NO CARTOON IMAGE) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-14 pb-12 text-center animate-fade-up">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-4">
          <Sparkles size={14} />
          <span>Industries We Serve • Accounting Lab</span>
        </div>

        <h1 className="font-[family-name:var(--font-jakarta)] font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight">
          Tailored Financial Support for{' '}
          <span className="text-[var(--color-accent)]">Sri Lankan Sectors.</span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl mx-auto mt-5 leading-relaxed">
          Every business operates differently. Select your sector below to see how Accounting Lab adapts cloud bookkeeping, payroll management, and financial reporting to fit your workflow.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-7">
          <Link
            href="/consultation"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
          >
            <span>Request a Consultation</span>
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)]/80 font-semibold text-sm hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
          >
            <span>Explore All Services</span>
          </Link>
        </div>
      </section>

      {/* 2. SECTOR PILL SELECTOR */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 animate-fade-up-delay-1">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            const active = idx === selectedIdx;
            return (
              <button
                key={ind.name}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 ${
                  active
                    ? 'bg-[var(--color-primary)] text-[var(--color-primary-fg)] border-transparent shadow-sm -translate-y-0.5'
                    : 'bg-[var(--bg-main)]/85 border-[var(--border-color)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
                }`}
              >
                <Icon
                  size={15}
                  className={active ? 'text-[var(--color-accent)]' : ''}
                />
                <span className="tabular-nums opacity-75">{ind.num}</span>
                <span>{ind.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. NESTED OUTER BOX WITH KUTTY INNER BOXES FOR ACTIVE SECTOR */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 animate-fade-up-delay-2">
        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[#0b2545] p-6 sm:p-10 space-y-8 shadow-xs">
          {/* Outer Box Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-slate-200">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[var(--color-accent)] shrink-0">
                <ActiveIcon size={23} />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[var(--color-accent)] tabular-nums">
                    Sector {current.num}
                  </span>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs font-semibold text-slate-600">
                    {current.tag}
                  </span>
                </div>
                <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-2xl sm:text-3xl text-[#0b2545]">
                  {current.name}
                </h2>
              </div>
            </div>

            <Link
              href={`/consultation?industry=${encodeURIComponent(current.name)}`}
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--color-accent)] text-white font-semibold text-xs sm:text-sm hover:opacity-95 transition-all shrink-0 self-start md:self-auto"
            >
              <span>{current.ctaLabel}</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
            {current.overview}
          </p>

          {/* Kutty Inner Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Inner Box 1: Common Financial Challenges */}
            <div className="rounded-2xl border border-slate-200 bg-white text-[#0b2545] p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-orange-50 text-[var(--color-accent)] flex items-center justify-center">
                  <AlertCircle size={17} />
                </span>
                <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-lg text-[#0b2545]">
                  Common Financial Challenges
                </h3>
              </div>

              <div className="space-y-2.5">
                {current.challenges.map((ch, i) => (
                  <div
                    key={ch}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 flex items-start gap-3"
                  >
                    <span className="font-[family-name:var(--font-jakarta)] font-extrabold text-xs text-[var(--color-accent)] tabular-nums mt-0.5">
                      0{i + 1}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {ch}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Inner Box 2: How Accounting Lab Supports You */}
            <div className="rounded-2xl border border-slate-200 bg-white text-[#0b2545] p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-orange-50 text-[var(--color-accent)] flex items-center justify-center">
                  <CheckCircle2 size={17} />
                </span>
                <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-lg text-[#0b2545]">
                  How Accounting Lab Supports You
                </h3>
              </div>

              <div className="space-y-2.5">
                {current.support.map((sup) => (
                  <div
                    key={sup}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[var(--color-accent)] shrink-0 mt-0.5"
                    />
                    <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {sup}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM DEEP BAND CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-[var(--color-primary)] text-[var(--color-primary-fg)] p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-2xl sm:text-3xl">
              Don&apos;t See Your Specific Business Model Listed?
            </h2>
            <p className="text-sm opacity-85 leading-relaxed">
              We work with diverse startups and SMEs across Sri Lanka—reach out to discuss your tailored workflow.
            </p>
          </div>
          <Link
            href="/consultation"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
          >
            <span>Get a Consultation</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}