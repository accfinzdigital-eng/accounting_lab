import Link from "next/link";
import {
  BookOpen,
  FileSpreadsheet,
  Wallet,
  CloudCog,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const guides = [
  {
    num: "01",
    category: "Virtual Finance",
    title: "When Does a Startup or SME Need a Virtual Finance Department?",
    readTime: "4 min read",
    icon: Wallet,
    summary:
      "Hiring a full in-house finance team early can strain budgets. Learn how structured monthly bookkeeping, reporting, and cloud workflows support growing teams without heavy overhead.",
    takeaways: [
      "Spot signs of spreadsheet fatigue and month-end backlogs early",
      "Separate daily transaction recording from management decision reviews",
      "Scale accounting support smoothly as headcount and volume grow",
    ],
    relatedHref: "/services/management-accounts",
  },
  {
    num: "02",
    category: "Bookkeeping Basics",
    title: "Building Clean Monthly Bookkeeping Habits for Growing Businesses",
    readTime: "5 min read",
    icon: FileSpreadsheet,
    summary:
      "Consistent income and expense tracking prevents year-end scramble and gives founders clear visibility into operating cash flow every month.",
    takeaways: [
      "Keep receipts, invoices, and bank records categorized consistently",
      "Review cash inflows and outflows before month-end closes",
      "Maintain organized records ready for management or advisor review",
    ],
    relatedHref: "/services/bookkeeping",
  },
  {
    num: "03",
    category: "Financial Reporting",
    title: "Understanding Profit & Loss, Balance Sheet, and Cash Flow Together",
    readTime: "5 min read",
    icon: BookOpen,
    summary:
      "Profit on paper does not always equal cash in hand. Here is how core financial statements work together to show real business health.",
    takeaways: [
      "Profit & Loss shows revenue, expenses, and operating margins over time",
      "Balance Sheet reflects assets, liabilities, and financial position",
      "Cash Flow highlights actual liquidity and timing across operations",
    ],
    relatedHref: "/services/financial-reporting",
  },
  {
    num: "04",
    category: "Cloud Workflows",
    title: "Moving From Scattered Spreadsheets to Structured Cloud Accounting",
    readTime: "4 min read",
    icon: CloudCog,
    summary:
      "Centralized digital financial records reduce version mix-ups and make collaboration smoother between business owners and your accounting team.",
    takeaways: [
      "Standardize chart of accounts and expense categories early",
      "Reduce reliance on disconnected manual sheets and physical files",
      "Improve visibility and workflow speed across your team",
    ],
    relatedHref: "/services/cloud-accounting-support",
  },
];

const checklists = [
  "Monthly income & expense records organized and categorized",
  "Bank & payment records reconciled on a consistent schedule",
  "Employee payroll calculations and salary records reviewed",
  "Core financial summaries and cash flow reviewed monthly",
];

export default function ResourcesPage() {
  return (
    <div className="space-y-14 py-12 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* 1. HERO HEADER */}
        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-11 space-y-5 animate-fade-up shadow-2xs">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-medium text-[var(--text-muted)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span>Resources &amp; Insights • Accounting Lab</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-5xl leading-[1.12] tracking-tight max-w-3xl">
            Practical Financial Guides for Startups &amp; SMEs
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
            Clear, practical notes on bookkeeping habits, financial statements, payroll organization, and cloud accounting workflows tailored for growing businesses in Sri Lanka.
          </p>

          <div className="pt-1 flex flex-wrap gap-3">
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
            >
              <span>Request a Consultation</span>
              <ArrowUpRight size={17} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] font-semibold text-sm hover:border-[var(--color-accent)]/60 transition-colors"
            >
              <span>Explore Services</span>
            </Link>
          </div>
        </section>

        {/* 2. GUIDES & ARTICLES GRID */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-up-delay-1">
          {guides.map((guide) => {
            const Icon = guide.icon;
            return (
              <article
                key={guide.num}
                className="group rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-8 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/60 hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
                      <span>{guide.num}</span>
                      <span>•</span>
                      <span>{guide.category}</span>
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">{guide.readTime}</span>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] flex items-center justify-center text-[var(--color-accent)] shrink-0 mt-0.5">
                      <Icon size={19} />
                    </div>
                    <h2 className="font-[family-name:var(--font-manrope)] font-bold text-xl sm:text-2xl leading-snug group-hover:text-[var(--color-accent)] transition-colors">
                      {guide.title}
                    </h2>
                  </div>

                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {guide.summary}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-[var(--border-color)]">
                    {guide.takeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <CheckCircle2 size={15} className="text-[var(--color-accent)] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1 flex items-center justify-between gap-4">
                  <Link
                    href={guide.relatedHref}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--color-accent)] hover:gap-2 transition-all"
                  >
                    <span>View Related Service</span>
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    href="/consultation"
                    className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    Ask About This →
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        {/* 3. MONTHLY FINANCE READINESS CHECKLIST BAND */}
        <section className="rounded-3xl bg-[var(--color-primary)] text-white p-7 sm:p-10 space-y-6 animate-fade-up-delay-2 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-white/80">
                Practical Routine
              </p>
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
                Monthly Financial Organization Checklist
              </h2>
              <p className="text-sm text-white/85">
                A simple baseline many startups and SMEs use to keep financial records dependable month after month.
              </p>
            </div>
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0F172A] font-semibold text-xs sm:text-sm shrink-0 hover:-translate-y-0.5 transition-transform"
            >
              <span>Get Help Setting This Up</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {checklists.map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-white/10 border border-white/15 p-4 flex items-center gap-3 text-xs sm:text-sm font-medium"
              >
                <CheckCircle2 size={18} className="text-white shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
