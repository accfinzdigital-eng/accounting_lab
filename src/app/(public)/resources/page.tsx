import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

const guides = [
  {
    num: "01",
    category: "Virtual Finance",
    title: "When Does a Startup or SME Need a Virtual Finance Department?",
    summary:
      "Hiring a full in-house finance team early can strain budgets. Structured monthly bookkeeping and reporting give growing teams clarity without heavy overhead.",
    points: [
      "Avoid spreadsheet fatigue and month-end backlogs early",
      "Separate daily transaction recording from management reviews",
      "Scale financial support smoothly as your team grows",
    ],
    relatedHref: "/services/management-accounts",
  },
  {
    num: "02",
    category: "Bookkeeping",
    title: "Building Clean Monthly Bookkeeping Habits for Growing Businesses",
    summary:
      "Consistent income and expense tracking prevents year-end scramble and keeps cash flow visible every month.",
    points: [
      "Keep receipts, invoices, and bank records organized consistently",
      "Track cash inflows and outflows before month-end closes",
      "Maintain clean records ready for management review",
    ],
    relatedHref: "/services/bookkeeping",
  },
  {
    num: "03",
    category: "Reporting",
    title: "Understanding Profit & Loss, Balance Sheet, and Cash Flow Together",
    summary:
      "Profit on paper does not always equal cash in hand. Core financial statements work together to show real business health.",
    points: [
      "Profit & Loss shows revenue, expenses, and margins over time",
      "Balance Sheet reflects assets, liabilities, and financial position",
      "Cash Flow highlights actual liquidity across operations",
    ],
    relatedHref: "/services/financial-reporting",
  },
  {
    num: "04",
    category: "Cloud Workflows",
    title: "Moving From Scattered Spreadsheets to Structured Cloud Accounting",
    summary:
      "Centralized digital financial records reduce file mix-ups and make collaboration smoother across your business.",
    points: [
      "Standardize categories and chart of accounts early",
      "Reduce reliance on disconnected sheets and manual files",
      "Access organized financial records safely from anywhere",
    ],
    relatedHref: "/cloud-accounting-support",
  },
];

export default function ResourcesPage() {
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
          Resources • Accounting Lab
        </p>

        <h1 className="font-[family-name:var(--font-jakarta)] font-extrabold text-4xl sm:text-5xl leading-[1.1] tracking-tight">
          Practical Guides for{" "}
          <span className="text-[var(--color-accent)]">Growing Businesses.</span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-xl mx-auto mt-4 leading-relaxed">
          Simple, practical notes on bookkeeping, financial statements, and cloud workflows for startups and SMEs in Sri Lanka.
        </p>
      </section>

      {/* 2. SIMPLE CLEAN GUIDE LIST */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 divide-y divide-[var(--border-color)] border-t border-b border-[var(--border-color)] animate-fade-up-delay-1">
        {guides.map((guide) => (
          <article key={guide.num} className="py-8 space-y-4">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
              <span className="text-[var(--color-accent)] tabular-nums">
                {guide.num}
              </span>
              <span className="text-[var(--text-muted)]">•</span>
              <span className="text-[var(--text-muted)]">{guide.category}</span>
            </div>

            <h2 className="font-[family-name:var(--font-jakarta)] font-bold text-xl sm:text-2xl leading-snug">
              {guide.title}
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {guide.summary}
            </p>

            <ul className="space-y-2 pt-1">
              {guide.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-main)]"
                >
                  <Check
                    size={16}
                    className="text-[var(--color-accent)] shrink-0 mt-0.5"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-sm font-semibold">
              <Link
                href={guide.relatedHref}
                className="inline-flex items-center gap-1.5 text-[var(--color-accent)] hover:underline"
              >
                <span>Explore Related Service</span>
                <ArrowRight size={15} />
              </Link>

              <Link
                href="/consultation"
                className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--color-accent)] transition-colors"
              >
                <span>Book a Consultation</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </article>
        ))}
      </section>

      {/* 3. SIMPLE BOTTOM CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 text-center">
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[#0b2545] p-7 sm:p-9 space-y-4">
          <h2 className="font-[family-name:var(--font-jakarta)] font-bold text-2xl text-[#0b2545]">
            Need help organizing your monthly finances?
          </h2>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            Talk with Accounting Lab to set up clean bookkeeping, reporting, or cloud workflows for your business.
          </p>
          <div className="pt-1">
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 transition-opacity"
            >
              <span>Request a Consultation</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}