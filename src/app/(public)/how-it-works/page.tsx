import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Initial Consultation",
    summary:
      "We start with a focused conversation to understand your business model, current accounting setup, team size, and immediate priorities.",
    clientDoes: "Share a quick overview of your business and current finance routines.",
    labDoes: "Listen, ask targeted questions, and clarify how we can help.",
  },
  {
    step: "02",
    title: "Business Assessment",
    summary:
      "We review your transaction volume, existing records or spreadsheets, and reporting goals to identify gaps and recommend a practical scope.",
    clientDoes: "Provide context on current workflows, bank accounts, or payroll needs.",
    labDoes: "Assess bookkeeping, reporting, and cloud workflow requirements.",
  },
  {
    step: "03",
    title: "Onboarding",
    summary:
      "Once the scope is agreed, we collect essential business details securely and establish clear communication and document handover routines.",
    clientDoes: "Share required onboarding details and agree on reporting cadence.",
    labDoes: "Set up secure onboarding checklists and service timelines.",
  },
  {
    step: "04",
    title: "Accounting Setup",
    summary:
      "We structure your chart of accounts, organize digital workflows or cloud accounting setup, and align opening balances and categories.",
    clientDoes: "Confirm business categories, key accounts, and workflow preferences.",
    labDoes: "Configure structured accounting records and cloud workflows.",
  },
  {
    step: "05",
    title: "Ongoing Financial Support",
    summary:
      "Your virtual finance workflow runs smoothly month after month with regular bookkeeping, payroll support, financial statements, and reviews.",
    clientDoes: "Review monthly reports and share ongoing business updates.",
    labDoes: "Maintain accurate records, timely reports, and dependable support.",
  },
];

const expectations = [
  "Clear scope and responsibilities agreed upfront",
  "Structured, repeatable monthly accounting routines",
  "Cloud-accessible financial records and timely summaries",
  "Scalable support as your startup or SME grows",
];

export default function HowItWorksPage() {
  return (
    <div className="relative pb-20 overflow-x-clip font-[family-name:var(--font-jakarta)]">
      {/* Blurred Small & Big Moving Action Circles Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      >
        <div
          style={{ animationDelay: "0s" }}
          className="animate-orb-large absolute -top-16 -left-16 w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-[var(--color-accent)]/14 blur-3xl"
        />
        <div
          style={{ animationDelay: "4s" }}
          className="animate-orb-large absolute top-[45%] -right-20 w-80 h-80 sm:w-[26rem] sm:h-[26rem] rounded-full bg-[var(--color-secondary)]/14 blur-3xl"
        />
        <div
          style={{ animationDelay: "2s" }}
          className="animate-orb-small absolute top-36 right-[24%] w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[var(--color-accent)]/20 blur-2xl"
        />
        <div
          style={{ animationDelay: "5s" }}
          className="animate-orb-small absolute bottom-28 left-[14%] w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[var(--color-secondary)]/20 blur-2xl"
        />
      </div>

      {/* 1. SIMPLE CENTERED HERO */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-14 pb-12 text-center animate-fade-up">
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-3">
          How It Works • Accounting Lab
        </p>

        <h1 className="font-[family-name:var(--font-jakarta)] font-extrabold text-4xl sm:text-5xl leading-[1.1] tracking-tight">
          A Simple 5-Step{" "}
          <span className="text-[var(--color-accent)]">Onboarding Process.</span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-xl mx-auto mt-4 leading-relaxed">
          Getting started with a virtual finance department shouldn&apos;t feel complicated. Here is how we take you from first chat to ongoing clarity.
        </p>

        <div className="pt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/consultation"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 transition-opacity"
          >
            <span>Start With Step 01</span>
            <ArrowUpRight size={16} />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)]/80 font-semibold text-sm hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </section>

      {/* 2. SIMPLE 5-STEP HAIRLINE WALKTHROUGH */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 divide-y divide-[var(--border-color)] border-t border-b border-[var(--border-color)] animate-fade-up-delay-1">
        {steps.map((item) => (
          <div key={item.step} className="py-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-[family-name:var(--font-jakarta)] font-extrabold text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-card)] text-[var(--color-accent)] tabular-nums">
                {item.step}
              </span>
              <h2 className="font-[family-name:var(--font-jakarta)] font-bold text-xl sm:text-2xl">
                {item.title}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {item.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-xs sm:text-sm">
              <div className="space-y-1">
                <p className="font-bold uppercase tracking-wider text-[11px] text-[var(--text-muted)]">
                  What You Do
                </p>
                <p className="text-[var(--text-main)]">{item.clientDoes}</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold uppercase tracking-wider text-[11px] text-[var(--color-accent)]">
                  What Accounting Lab Does
                </p>
                <p className="text-[var(--text-main)]">{item.labDoes}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 3. SIMPLE EXPECTATIONS & CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 space-y-8">
        <div className="space-y-4">
          <h2 className="font-[family-name:var(--font-jakarta)] font-bold text-xl sm:text-2xl">
            What You Can Expect Working With Us
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {expectations.map((exp) => (
              <li
                key={exp}
                className="flex items-start gap-2.5 text-sm text-[var(--text-main)]"
              >
                <Check
                  size={16}
                  className="text-[var(--color-accent)] shrink-0 mt-0.5"
                />
                <span>{exp}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[#0b2545] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <h2 className="font-[family-name:var(--font-jakarta)] font-bold text-xl sm:text-2xl text-[#0b2545]">
              Ready to take the first step?
            </h2>
            <p className="text-sm text-slate-600">
              Book a short consultation to review your current setup and goals.
            </p>
          </div>
          <Link
            href="/consultation"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 transition-opacity"
          >
            <span>Request a Consultation</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}