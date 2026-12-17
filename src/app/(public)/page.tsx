import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const servicesList = [
  {
    num: "01",
    title: "Bookkeeping",
    detail: "Daily transaction recording, bank reconciliation, and organized cloud ledgers.",
    href: "/services/bookkeeping",
  },
  {
    num: "02",
    title: "Payroll Management",
    detail: "Accurate salary calculations, deductions, and structured monthly payroll schedules.",
    href: "/services/payroll-management",
  },
  {
    num: "03",
    title: "Financial Reporting",
    detail: "Monthly Profit & Loss, Balance Sheet, and Cash Flow statements with clear clarity.",
    href: "/services/financial-reporting",
  },
  {
    num: "04",
    title: "Management Accounts",
    detail: "Margin tracking, cost trends, and practical insights for smarter business decisions.",
    href: "/services/management-accounts",
  },
  {
    num: "05",
    title: "Cloud Accounting Support",
    detail: "Smooth cloud setup and ongoing remote finance support tailored for your team.",
    href: "/services/cloud-accounting-support",
  },
];

const steps = [
  {
    code: "STEP 01",
    title: "Initial Consultation & Assessment",
    desc: "We understand your business stage, current records, and monthly reporting goals.",
  },
  {
    code: "STEP 02",
    title: "Cloud Structure & Onboarding",
    desc: "We set up clean workflows, chart of accounts, and document sharing without disruption.",
  },
  {
    code: "STEP 03",
    title: "Ongoing Virtual Finance",
    desc: "Consistent monthly bookkeeping, payroll, and reports delivered online across Sri Lanka.",
  },
];

const industries = [
  "Startups & Entrepreneurs",
  "Small & Medium Enterprises",
  "Retail & E-Commerce",
  "Hospitality & Services",
  "Trading & Agencies",
];

export default function HomePage() {
  return (
    <div className="relative pb-20 overflow-x-clip">
      {/* Blurred Small & Big Moving Action Circles Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      >
        {/* Big Blurred Circles */}
        <div
          style={{ animationDelay: "0s" }}
          className="animate-orb-large absolute -top-16 -left-16 w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-[var(--color-accent)]/14 blur-3xl"
        />
        <div
          style={{ animationDelay: "4s" }}
          className="animate-orb-large absolute top-[42%] -right-20 w-80 h-80 sm:w-[26rem] sm:h-[26rem] rounded-full bg-[var(--color-secondary)]/14 blur-3xl"
        />
        <div
          style={{ animationDelay: "7s" }}
          className="animate-orb-large absolute -bottom-24 left-[22%] w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[var(--color-accent)]/12 blur-3xl"
        />

        {/* Small Blurred Action Circles */}
        <div
          style={{ animationDelay: "1s" }}
          className="animate-orb-small absolute top-36 right-[28%] w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[var(--color-accent)]/20 blur-2xl"
        />
        <div
          style={{ animationDelay: "3.5s" }}
          className="animate-orb-small absolute top-[58%] left-[12%] w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[var(--color-secondary)]/20 blur-2xl"
        />
        <div
          style={{ animationDelay: "5.5s" }}
          className="animate-orb-small absolute bottom-32 right-[18%] w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-[var(--color-accent)]/18 blur-2xl"
        />
      </div>

      {/* 1. HERO: CENTERED EDITORIAL HEADLINE & CTA (NO CARTOON IMAGE) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center">
        <div className="space-y-6 animate-fade-up flex flex-col items-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
            <Sparkles size={14} />
            <span>AccountingLab • Colombo &amp; All-Island Online</span>
          </div>

          <h1 className="font-[family-name:var(--font-jakarta)] font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight max-w-4xl mx-auto">
            Your Virtual Finance{" "}
            <span className="text-[var(--color-accent)]">Department.</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed">
            Modern cloud accounting, bookkeeping, payroll management, and financial reporting—built so founders and SMEs across Sri Lanka can focus on growth.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/consultation"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <a
              href="https://wa.me/94777440265"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)]/70 backdrop-blur-xs font-semibold text-sm hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors duration-200"
            >
              <MessageCircle size={17} />
              <span>WhatsApp 077 744 0265</span>
            </a>
          </div>

          {/* Centered Hairline Metrics */}
          <div className="pt-8 mt-2 border-t border-[var(--border-color)] grid grid-cols-3 gap-8 sm:gap-14 max-w-xl w-full">
            <div>
              <p className="font-[family-name:var(--font-jakarta)] font-extrabold text-2xl sm:text-3xl tabular-nums">
                100%
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">Cloud Workflow</p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-jakarta)] font-extrabold text-2xl sm:text-3xl text-[var(--color-accent)] tabular-nums">
                All-Island
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">Remote Support</p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-jakarta)] font-extrabold text-2xl sm:text-3xl tabular-nums">
                Monthly
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">Clear Reporting</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES PATTERN: OUTER BOX WITH KUTTY INNER BOXES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-up-delay-2">
        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)] p-6 sm:p-10 space-y-8 shadow-xs">
          {/* Outer Box Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border-color)]">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
                Core Capabilities
              </p>
              <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-2xl sm:text-4xl tracking-tight text-[var(--text-main)]">
                Structured Accounting Without Heavy Overhead
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-main)] hover:text-[var(--color-accent)] transition-colors shrink-0"
            >
              <span>All Services</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Kutty Kutty Inner Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicesList.map((item) => (
              <Link
                key={item.num}
                href={item.href}
                className="group rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-main)] p-5 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)] hover:shadow-md"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-[var(--color-accent)]/15 text-[var(--color-accent)] font-[family-name:var(--font-jakarta)] font-extrabold text-xs tabular-nums">
                      {item.num}
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-[var(--color-accent)] transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>

                  <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-lg text-[var(--text-main)] group-hover:text-[var(--color-accent)] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS: ASYMMETRIC EDITORIAL FLOW */}
      <section className="border-t border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
              How AccountingLab Works
            </p>
            <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight">
              Calm, Organized Numbers Every Single Month
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              Backed by structured financial processes and responsive communication, we help startups and SMEs stay organized from day one.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] hover:underline"
              >
                <span>About AccountingLab</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            {steps.map((s) => (
              <div
                key={s.code}
                className="border-l-2 border-[var(--color-accent)] pl-6 py-1 space-y-1.5 transition-all duration-300 hover:pl-7"
              >
                <span className="text-xs font-bold tracking-widest text-[var(--color-accent)]">
                  {s.code}
                </span>
                <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-xl">
                  {s.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{s.desc}</p>
              </div>
            ))}

            {/* Inline Industry Strip */}
            <div className="pt-6 border-t border-[var(--border-color)] space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                Industries We Serve
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                {industries.map((ind) => (
                  <span key={ind} className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL QUOTE + CLEAN CTA BAND */}
      <section className="border-t border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 space-y-14">
          <blockquote className="max-w-3xl space-y-4">
            <p className="font-[family-name:var(--font-jakarta)] font-bold text-2xl sm:text-3xl leading-snug tracking-tight">
              &ldquo;AccountingLab gave our growing team clear monthly numbers and dependable bookkeeping without the overhead of an in-house finance department.&rdquo;
            </p>
            <footer className="text-sm text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--text-main)]">Kasun Perera</span> • LankaTech Solutions (Pvt) Ltd
            </footer>
          </blockquote>

          <div className="rounded-2xl bg-[var(--color-primary)] text-[var(--color-primary-fg)] px-7 py-10 sm:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-2xl sm:text-3xl">
                Ready to simplify your business finances?
              </h2>
              <p className="text-sm opacity-85">
                Start with a conversation—online across Sri Lanka or connected with our Colombo team.
              </p>
            </div>

            <Link
              href="/consultation"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm shrink-0 hover:opacity-95 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>Get a Free Consultation</span>
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}