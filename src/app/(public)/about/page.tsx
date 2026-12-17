import Link from "next/link";
import {
  Building2,
  Target,
  Eye,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

const missionVision = [
  {
    title: "Our Mission",
    icon: Target,
    text: "To provide startups and SMEs in Sri Lanka with dependable, cloud-enabled accounting, bookkeeping, and financial reporting that support clear decision-making and sustainable growth.",
  },
  {
    title: "Our Vision",
    icon: Eye,
    text: "To be a trusted virtual finance partner for emerging and growing businesses, combining structured financial discipline with accessible modern workflows.",
  },
];

const businessApproach = [
  {
    num: "01",
    title: "Structured Processes",
    desc: "Consistent transaction tracking, reconciliation routines, and organized financial records tailored to your business scale.",
  },
  {
    num: "02",
    title: "Cloud-First Workflows",
    desc: "Digital record accessibility and streamlined collaboration so founders can view financial clarity without paperwork bottlenecks.",
  },
  {
    num: "03",
    title: "Practical Reporting",
    desc: "Clear summaries and management insights focused on cash flow, performance trends, and everyday business priorities.",
  },
];

const ourValues = [
  "Integrity & Confidentiality",
  "Accuracy & Accountability",
  "Transparency & Clarity",
  "Responsiveness & Partnership",
];

const whyChooseUs = [
  "Backed by AccFinz International Pvt Ltd with a focus on startups and SMEs",
  "Flexible service packages that adapt as your business evolves",
  "Clear communication without heavy internal finance overhead",
  "Organized records ready for management review and growth planning",
];

export default function AboutPage() {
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

      {/* 1. EDITORIAL HERO & COMPANY OVERVIEW */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 animate-fade-up">
        <div className="space-y-5 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span>About Us • Accounting Lab</span>
          </div>

          <h1 className="font-bold text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] tracking-tight">
            Your Virtual Finance Department,{" "}
            <span className="text-[var(--color-accent)]">Built for Growing Businesses</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pt-10 mt-10 border-t border-[var(--border-color)]">
          <div className="space-y-2.5">
            <h2 className="font-bold text-xl">Company Overview</h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              Accounting Lab is a cloud-based accounting and bookkeeping service designed to operate as a virtual finance department for startups and Small &amp; Medium Enterprises (SMEs) across Sri Lanka.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-bold text-xl">About Accounting Lab</h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              We help business owners keep daily records organized, manage payroll workflows, generate clear financial reports, and gain practical visibility into business performance—without the cost of building a full in-house finance team from day one.
            </p>
          </div>
        </div>
      </section>

      {/* 2. POWERED BY ACCFINZ INTERNATIONAL BAND */}
      <section className="border-t border-[var(--border-color)] animate-fade-up-delay-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="rounded-2xl bg-[var(--color-primary)] text-[var(--color-primary-fg)] p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider opacity-90">
                <Building2 size={16} />
                <span>Powered by AccFinz International Pvt Ltd</span>
              </div>
              <h2 className="font-bold text-2xl sm:text-3xl">
                Strong Foundational Backing &amp; Professional Standards
              </h2>
              <p className="text-sm sm:text-base opacity-85 leading-relaxed">
                Accounting Lab is powered by AccFinz International Pvt Ltd, bringing structured financial governance, reliable service delivery, and modern cloud accounting support to Sri Lankan entrepreneurs and SMEs.
              </p>
            </div>

            <Link
              href="/services"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--color-accent)] text-white font-semibold text-xs sm:text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
            >
              <span>Explore Services</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION (CLEAN DIVIDED COLUMNS) */}
      <section className="border-t border-[var(--border-color)] animate-fade-up-delay-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:divide-x md:divide-[var(--border-color)]">
          {missionVision.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className={`space-y-4 ${idx === 1 ? "md:pl-10" : ""}`}>
                <div className="inline-flex items-center gap-2.5 text-[var(--color-accent)]">
                  <Icon size={20} />
                  <h2 className="font-bold text-2xl text-[var(--text-main)]">{item.title}</h2>
                </div>
                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. BUSINESS APPROACH (NUMBERED HAIRLINE ROWS) */}
      <section className="border-t border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-8">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
              Methodology
            </p>
            <h2 className="font-bold text-2xl sm:text-3xl">Our Business Approach</h2>
          </div>

          <div className="divide-y divide-[var(--border-color)] border-t border-b border-[var(--border-color)]">
            {businessApproach.map((item) => (
              <div
                key={item.num}
                className="py-6 px-2 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors hover:bg-[var(--bg-card)]/40"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-bold text-sm text-[var(--color-accent)] tabular-nums shrink-0">
                    {item.num}
                  </span>
                  <h3 className="font-bold text-xl">{item.title}</h3>
                </div>
                <p className="text-sm text-[var(--text-muted)] max-w-xl pl-10 md:pl-0 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VALUES & WHY CHOOSE US (CLEAN EDITORIAL LISTS) */}
      <section className="border-t border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-5">
            <h2 className="font-bold text-2xl">Our Values</h2>
            <ul className="space-y-3.5 border-t border-[var(--border-color)] pt-5">
              {ourValues.map((val) => (
                <li key={val} className="flex items-center gap-3 text-sm sm:text-base">
                  <CheckCircle2 size={18} className="text-[var(--color-accent)] shrink-0" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <h2 className="font-bold text-2xl">Why Businesses Choose Us</h2>
            <ul className="space-y-3.5 border-t border-[var(--border-color)] pt-5">
              {whyChooseUs.map((reason) => (
                <li key={reason} className="flex items-center gap-3 text-sm sm:text-base">
                  <CheckCircle2 size={18} className="text-[var(--color-accent)] shrink-0" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. CALL-TO-ACTION */}
      <section className="border-t border-[var(--border-color)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14">
          <div className="rounded-2xl bg-[var(--bg-card)] text-[#0b2545] border border-[var(--border-color)] p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-bold text-2xl sm:text-3xl text-[#0b2545]">
                Looking for a Dependable Virtual Finance Partner?
              </h2>
              <p className="text-sm text-slate-600">
                Book a consultation with Accounting Lab to discuss your bookkeeping, payroll, and reporting needs.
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
        </div>
      </section>
    </div>
  );
}