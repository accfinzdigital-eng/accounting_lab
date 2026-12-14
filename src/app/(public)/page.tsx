import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Quote,
  PhoneCall,
} from "lucide-react";

const solutionCards = [
  {
    title: "Bookkeeping",
    desc: "Daily transaction recording, income & expense tracking, and organized financial records.",
    href: "/services/bookkeeping",
  },
  {
    title: "Payroll Management",
    desc: "Employee payroll calculations, salary processing support, and structured payroll records.",
    href: "/services/payroll-management",
  },
  {
    title: "Financial Reporting",
    desc: "Profit & Loss, Balance Sheet, Cash Flow reports, and clear performance summaries.",
    href: "/services/financial-reporting",
  },
];

const pillars = [
  {
    title: "Experienced & Reliable",
    desc: "Structured financial support backed by AccFinz International Pvt Ltd.",
  },
  {
    title: "Personalized Approach",
    desc: "Tailored accounting and reporting workflows for Sri Lankan startups & SMEs.",
  },
  {
    title: "Stress-Free Management",
    desc: "Organized records and monthly visibility so you can focus on growth.",
  },
];

const industryHighlights = [
  {
    name: "Startups & Entrepreneurs",
    desc: "Lean cloud accounting, expense clarity, and structured financial foundations.",
  },
  {
    name: "Small & Medium Enterprises",
    desc: "Consistent bookkeeping, payroll support, and monthly financial reporting.",
  },
  {
    name: "Retail, Hospitality & Services",
    desc: "Practical cash flow tracking, vendor/revenue records, and management accounts.",
  },
];

const processSteps = [
  "01. Initial Consultation",
  "02. Business Assessment",
  "03. Onboarding",
  "04. Accounting Setup",
  "05. Ongoing Financial Support",
];

const testimonials = [
  {
    quote:
      "Accounting Lab gave our growing team clear monthly numbers without the overhead of a full-time finance department.",
    client: "Kasun Perera",
    business: "LankaTech Solutions (Pvt) Ltd",
  },
  {
    quote:
      "Their structured bookkeeping and timely reporting helped us stay organized while focusing on expanding our operations.",
    client: "Nethmi Silva",
    business: "Ceylon Craft Retail",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-16 pb-12">
      {/* 1. HERO SECTION */}
      <section className="pt-10 pb-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <h1 className="font-[family-name:var(--font-manrope)] font-bold text-4xl sm:text-5xl leading-[1.1] tracking-tight">
              Your Virtual Finance Department.
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-xl leading-relaxed">
              Reliable cloud accounting, bookkeeping, payroll management, and financial reporting for startups and SMEs across Sri Lanka.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-xs transition-transform duration-300 hover:-translate-y-0.5">
                <span className="font-bold text-sm text-[var(--color-accent)]">SME &amp; Startup</span>
                <span className="text-[var(--text-muted)]">Focused in Sri Lanka</span>
              </div>

              <Link
                href="/consultation"
                aria-label="Get a Consultation"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
              >
                <span>Consult Now</span>
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 animate-fade-up-delay-1">
            <div className="animate-gentle-float rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-7 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Accounting Lab • Sri Lanka</p>
                  <p className="font-[family-name:var(--font-manrope)] font-bold text-lg">
                    Cloud Accounting &amp; Bookkeeping
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--color-accent)]/15 text-[var(--color-accent)]">
                  Virtual Finance
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] p-4 space-y-1 transition-colors hover:border-[var(--color-accent)]/50">
                  <p className="text-xs text-[var(--text-muted)]">Core Scope</p>
                  <p className="font-[family-name:var(--font-manrope)] font-bold text-base">
                    Bookkeeping, Payroll &amp; Reports
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] p-4 space-y-1 transition-colors hover:border-[var(--color-accent)]/50">
                  <p className="text-xs text-[var(--text-muted)]">Backed By</p>
                  <p className="font-[family-name:var(--font-manrope)] font-bold text-base">
                    AccFinz International Pvt Ltd
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] p-4 flex items-center justify-between gap-3">
                <span className="text-xs text-[var(--text-muted)]">
                  Management Accounts &amp; Cloud Accounting Support
                </span>
                <Link
                  href="/services"
                  className="text-xs font-semibold text-[var(--color-accent)] inline-flex items-center gap-1 shrink-0 hover:gap-1.5 transition-all"
                >
                  All 5 Services <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEEP BAND: COMPREHENSIVE ACCOUNTING SOLUTIONS */}
      <section className="px-4 sm:px-6 animate-fade-up-delay-2">
        <div className="max-w-6xl mx-auto rounded-3xl bg-[var(--color-primary)] text-white p-7 sm:p-10 space-y-8 shadow-sm">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
              Comprehensive Accounting Solutions
            </h2>
            <p className="text-sm text-white/80">
              Trusted financial support to keep your business records clear, organized, and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {solutionCards.map((card) => (
              <div
                key={card.title}
                className="group rounded-2xl bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-color)] p-6 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="space-y-2.5 text-center">
                  <h3 className="font-[family-name:var(--font-manrope)] font-bold text-lg">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <div className="text-center">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--color-primary)] text-white hover:opacity-95 transition"
                  >
                    Learn More <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}

            <div className="group rounded-2xl bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-color)] p-6 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="space-y-2.5 text-center">
                <h3 className="font-[family-name:var(--font-manrope)] font-bold text-lg">
                  Management Accounts &amp; Cloud Setup
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  Monthly performance insights, cloud workflows, and a tailored consultation for your business.
                </p>
              </div>
              <div className="flex justify-center">
                <Link
                  href="/consultation"
                  aria-label="Get a Consultation"
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-[var(--color-accent)] text-white font-semibold text-xs hover:opacity-95 transition-transform duration-200 group-hover:scale-105"
                >
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. YOUR TRUSTED ACCOUNTING PARTNER */}
      <section className="py-4 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-7 space-y-4 transition-all duration-300 hover:shadow-md">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
                Powered by AccFinz International Pvt Ltd
              </p>
              <h3 className="font-[family-name:var(--font-manrope)] font-bold text-2xl">
                Built for Startups &amp; SMEs Across Sri Lanka
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                From daily bookkeeping and payroll calculations to financial reporting and management accounts, we act as your dependable virtual finance department.
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                {processSteps.slice(0, 3).map((st) => (
                  <span
                    key={st}
                    className="text-xs px-3 py-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-main)]"
                  >
                    {st}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-4xl">
                Your Trusted Accounting Partner
              </h2>
              <p className="text-base font-medium text-[var(--text-muted)]">
                Structured, cloud-enabled, and practical—we help business owners stay on top of their numbers.
              </p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Accounting Lab brings organized financial record keeping, timely reporting, and clear communication together so founders and managers can make confident operational decisions without heavy internal overhead.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 space-y-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-accent)]/50"
                >
                  <h3 className="font-[family-name:var(--font-manrope)] font-bold text-sm">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] hover:gap-2.5 transition-all"
              >
                Read More About Us <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEEP BAND: HOW IT WORKS & INDUSTRIES WE SERVE */}
      <section className="px-4 sm:px-6">
        <div className="max-w-6xl mx-auto rounded-3xl bg-[var(--color-primary)] text-white p-7 sm:p-10 space-y-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
                How We Support Your Business
              </h2>
              <p className="text-sm text-white/80">
                A clear onboarding flow across Startups, SMEs, Retail, Hospitality, and Service Providers.
              </p>
            </div>
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0F172A] font-semibold text-xs sm:text-sm shrink-0 hover:-translate-y-0.5 transition-transform"
            >
              Get in Touch <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {processSteps.map((step) => (
              <div
                key={step}
                className="rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-xs sm:text-sm font-medium transition-colors hover:bg-white/15"
              >
                {step}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            {industryHighlights.map((ind) => (
              <div
                key={ind.name}
                className="rounded-2xl bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-color)] p-6 space-y-2.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center gap-2 text-[var(--color-accent)]">
                  <CheckCircle2 size={18} />
                  <h3 className="font-[family-name:var(--font-manrope)] font-bold text-base text-[var(--text-main)]">
                    {ind.name}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {ind.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLIENT TESTIMONIALS & FINAL CTA */}
      <section className="px-4 sm:px-6 space-y-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.client}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 space-y-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <Quote size={22} className="text-[var(--color-accent)]" />
              <p className="text-sm sm:text-base leading-relaxed">“{t.quote}”</p>
              <div className="pt-2 border-t border-[var(--border-color)]">
                <p className="font-semibold text-sm">{t.client}</p>
                <p className="text-xs text-[var(--text-muted)]">{t.business}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
              Ready to Simplify Your Business Finances?
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Book a consultation with Accounting Lab to discuss your bookkeeping, payroll, and reporting needs.
            </p>
          </div>
          <Link
            href="/consultation"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
          >
            <PhoneCall size={16} />
            <span>Get a Consultation</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
