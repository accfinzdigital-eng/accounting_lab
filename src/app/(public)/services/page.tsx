'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Sparkles,
} from 'lucide-react';
import { SERVICES_DATA } from '@/data/services';

export default function ServicesPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES_DATA[activeIndex] ?? SERVICES_DATA[0];

  return (
    <div className="relative pb-24 overflow-x-clip">
      {/* Ambient Blurred Orbs */}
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
      </div>

      {/* 1. CENTERED EDITORIAL HERO */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-14 pb-12 text-center animate-fade-up">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-4">
          <Sparkles size={14} />
          <span>Services • Accounting Lab</span>
        </div>

        <h1 className="font-[family-name:var(--font-jakarta)] font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight">
          Structured Finance,{' '}
          <span className="text-[var(--color-accent)]">Built Around Your Stage</span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl mx-auto mt-5 leading-relaxed">
          Select a core capability below to inspect deliverables, workflow structure, and how our virtual finance team supports your daily operations.
        </p>
      </section>

      {/* 2. INTERACTIVE SPLIT WORKSPACE (LEFT SELECTOR + RIGHT LIVE STAGE) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-16 animate-fade-up-delay-1">
        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-main)]/80 backdrop-blur-md p-4 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left: Interactive Service Selector Rail */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
              <div className="px-2 pb-2 flex items-center justify-between border-b border-[var(--border-color)]">
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                  Core Capabilities
                </span>
                <span className="text-xs font-semibold text-[var(--color-accent)] tabular-nums">
                  0{activeIndex + 1} / 0{SERVICES_DATA.length}
                </span>
              </div>

              <div className="space-y-2 py-1">
                {SERVICES_DATA.map((service, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={service.slug}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full text-left rounded-2xl px-4 py-4 transition-all duration-200 flex items-center justify-between gap-3 border ${
                        isSelected
                          ? 'bg-[var(--color-primary)] text-[var(--color-primary-fg)] border-transparent shadow-sm translate-x-1'
                          : 'bg-transparent border-transparent hover:border-[var(--border-color)] hover:bg-[var(--bg-card)]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`font-[family-name:var(--font-jakarta)] font-extrabold text-xs px-2.5 py-1 rounded-lg tabular-nums shrink-0 ${
                            isSelected
                              ? 'bg-[var(--color-accent)] text-white'
                              : 'bg-[var(--bg-card)] text-[var(--color-accent)]'
                          }`}
                        >
                          {service.num}
                        </span>
                        <div className="truncate">
                          <p className="font-[family-name:var(--font-jakarta)] font-bold text-base truncate">
                            {service.name}
                          </p>
                          <p
                            className={`text-xs truncate ${
                              isSelected ? 'opacity-80' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {service.tag}
                          </p>
                        </div>
                      </div>

                      <ArrowRight
                        size={16}
                        className={`shrink-0 transition-transform duration-200 ${
                          isSelected
                            ? 'text-[var(--color-accent)] translate-x-0.5'
                            : 'text-[var(--text-muted)] opacity-50'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 px-2">
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--color-accent)] transition-colors"
                >
                  <Layers size={14} />
                  <span>See our 3-step onboarding workflow →</span>
                </Link>
              </div>
            </div>

            {/* Right: Active Service Spotlight Panel */}
            <div className="lg:col-span-7 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[#0b2545] p-6 sm:p-9 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-[var(--color-accent)]">
                    <span>Service {activeService.num}</span>
                    <span>•</span>
                    <span>{activeService.tag}</span>
                  </span>
                </div>

                <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-2xl sm:text-3xl text-[#0b2545] tracking-tight">
                  {activeService.name}
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeService.shortDesc}
                </p>

                {/* Deliverables Nested Sub-Box */}
                <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Key Deliverables &amp; Scope
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeService.scope.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[var(--color-accent)] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                <Link
                  href={`/services/${activeService.slug}`}
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 transition-all"
                >
                  <span>Full Scope &amp; FAQs</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <Link
                  href={`/consultation?service=${encodeURIComponent(activeService.name)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0b2545] hover:text-[var(--color-accent)] transition-colors"
                >
                  <span>Book for {activeService.name}</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ASYMMETRIC CUSTOM MIX CALLOUT */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-[var(--color-primary)] text-[var(--color-primary-fg)] p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest opacity-80">
              Flexible Retainer
            </span>
            <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-2xl sm:text-3xl">
              Want to Combine Multiple Services?
            </h2>
            <p className="text-sm opacity-85 leading-relaxed">
              Mix daily bookkeeping, monthly payroll, management accounts, and cloud software setup into a single predictable monthly plan tailored to your business size.
            </p>
          </div>

          <Link
            href="/consultation"
            className="group shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
          >
            <span>Build Your Plan</span>
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}