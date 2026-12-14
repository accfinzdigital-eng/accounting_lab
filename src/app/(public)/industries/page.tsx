import Link from "next/link";
import {
  Rocket,
  Building2,
  Store,
  Utensils,
  Briefcase,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const industries = [
  {
    num: "01",
    name: "Startups",
    icon: Rocket,
    overview:
      "Early-stage ventures and growing startups need clean financial records and cost visibility from day one without hiring a full in-house finance team.",
    challenges: [
      "Tracking early operating expenses and cash burn clearly",
      "Avoiding messy spreadsheets as transactions grow",
      "Maintaining structured records ready for founder or investor reviews",
    ],
    support: [
      "Structured bookkeeping and expense categorization",
      "Cloud accounting setup and organized digital records",
      "Clear monthly summaries and management insights",
    ],
    ctaLabel: "Startups Consultation",
  },
  {
    num: "02",
    name: "SMEs",
    icon: Building2,
    overview:
      "Small and Medium Enterprises across Sri Lanka require consistent monthly accounting, dependable payroll calculations, and structured reporting to scale smoothly.",
    challenges: [
      "Managing monthly transaction volume and reconciliations on time",
      "Keeping employee salary records and monthly reports organized",
      "Gaining visibility into profitability and budget performance",
    ],
    support: [
      "Ongoing bookkeeping, payroll support, and financial reporting",
      "Profit & Loss, Balance Sheet, and Cash Flow visibility",
      "Monthly management accounts for operational decisions",
    ],
    ctaLabel: "SMEs Consultation",
  },
  {
    num: "03",
    name: "Retail Businesses",
    icon: Store,
    overview:
      "Retail shops and multi-channel sellers deal with frequent daily sales, supplier payments, and ongoing expense tracking that require disciplined record keeping.",
    challenges: [
      "Keeping daily sales and purchase records accurate and up to date",
      "Tracking supplier bills and operating costs across periods",
      "Understanding net margins beyond top-line sales",
    ],
    support: [
      "Consistent income, expense, and transaction recording",
      "Structured financial summaries and cash flow tracking",
      "Cloud record accessibility for multi-location oversight",
    ],
    ctaLabel: "Retail Consultation",
  },
  {
    num: "04",
    name: "Hospitality Businesses",
    icon: Utensils,
    overview:
      "Hotels, cafes, guesthouses, and tourism operators experience seasonal demand shifts and frequent vendor/staff expenses that benefit from clear monthly tracking.",
    challenges: [
      "Managing seasonal revenue fluctuations and cash flow timing",
      "Tracking vendor payables, supplies, and staff payroll smoothly",
      "Monitoring monthly operating costs against performance",
    ],
    support: [
      "Organized bookkeeping and cash flow reporting",
      "Payroll calculation and record support for staff teams",
      "Periodic performance summaries and budget monitoring",
    ],
    ctaLabel: "Hospitality Consultation",
  },
  {
    num: "05",
    name: "Professional Service Providers",
    icon: Briefcase,
    overview:
      "Agencies, consultancies, studios, and advisory teams focus on client delivery—where clean invoicing, expense tracking, and monthly reporting keep operations sharp.",
    challenges: [
      "Separating client billing, retainers, and team/operating expenses",
      "Maintaining clear monthly profit and cash flow visibility",
      "Reducing administrative time spent on manual accounting tasks",
    ],
    support: [
      "Reliable bookkeeping and structured financial reporting",
      "Payroll processing support for growing service teams",
      "Monthly management accounts and cloud workflow support",
    ],
    ctaLabel: "Service Providers Consultation",
  },
];

export default function IndustriesPage() {
  return (
    <div className="space-y-14 py-12 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* 1. HERO HEADER */}
        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-11 space-y-5 animate-fade-up shadow-2xs">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-medium text-[var(--text-muted)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span>Industries We Serve • Accounting Lab</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-5xl leading-[1.12] tracking-tight max-w-3xl">
            Tailored Financial Support for Sri Lankan Sectors
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
            Every business operates differently. Accounting Lab adapts cloud bookkeeping, payroll management, and financial reporting to fit how your industry works.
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
              <span>Explore All Services</span>
            </Link>
          </div>
        </section>

        {/* 2. SECTOR QUICK JUMP BAR */}
        <section className="flex flex-wrap gap-2.5 animate-fade-up-delay-1">
          {industries.map((ind) => (
            <a
              key={ind.name}
              href={`#industry-${ind.num}`}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
            >
              {ind.num}. {ind.name}
            </a>
          ))}
        </section>

        {/* 3. DETAILED INDUSTRY BLOCKS */}
        <section className="space-y-6 animate-fade-up-delay-2">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.name}
                id={`industry-${ind.num}`}
                className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-9 space-y-6 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-color)] pb-5">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                      <Icon size={21} />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
                        Sector {ind.num}
                      </span>
                      <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
                        {ind.name}
                      </h2>
                    </div>
                  </div>

                  <Link
                    href={`/consultation?industry=${encodeURIComponent(ind.name)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[var(--color-primary)] text-white hover:opacity-95 transition shrink-0 self-start sm:self-auto"
                  >
                    <span>{ind.ctaLabel}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-4xl">
                  {ind.overview}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                  <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] p-5 space-y-3">
                    <h3 className="font-[family-name:var(--font-manrope)] font-bold text-base">
                      Common Financial Challenges
                    </h3>
                    <ul className="space-y-2.5">
                      {ind.challenges.map((ch) => (
                        <li key={ch} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-muted)]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0 mt-1.5" />
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] p-5 space-y-3">
                    <h3 className="font-[family-name:var(--font-manrope)] font-bold text-base">
                      How Accounting Lab Supports You
                    </h3>
                    <ul className="space-y-2.5">
                      {ind.support.map((sup) => (
                        <li key={sup} className="flex items-start gap-2.5 text-xs sm:text-sm">
                          <CheckCircle2 size={16} className="text-[var(--color-accent)] shrink-0 mt-0.5" />
                          <span>{sup}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* 4. BOTTOM DEEP BAND CTA */}
        <section className="rounded-3xl bg-[var(--color-primary)] text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
              Don&apos;t See Your Specific Business Model Listed?
            </h2>
            <p className="text-sm text-white/85">
              We work with diverse startups and SMEs across Sri Lanka—reach out to discuss your tailored workflow.
            </p>
          </div>
          <Link
            href="/consultation"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
          >
            <span>Get a Consultation</span>
            <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </div>
  );
}
