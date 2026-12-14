import Link from "next/link";
import {
  Building2,
  Target,
  Eye,
  Layers,
  Award,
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
    step: "01 • Structured Processes",
    desc: "Consistent transaction tracking, reconciliation routines, and organized financial records tailored to your business scale.",
  },
  {
    step: "02 • Cloud-First Workflows",
    desc: "Digital record accessibility and streamlined collaboration so founders can view financial clarity without paperwork bottlenecks.",
  },
  {
    step: "03 • Practical Reporting",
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
    <div className="space-y-14 py-12 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* 1. HERO / COMPANY OVERVIEW */}
        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-11 space-y-6 animate-fade-up shadow-2xs">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-medium text-[var(--text-muted)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span>About Us • Accounting Lab</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-5xl leading-[1.12] tracking-tight max-w-4xl">
            Your Virtual Finance Department, Built for Growing Businesses
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2 text-[var(--text-muted)] leading-relaxed">
            <div className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-xl text-[var(--text-main)]">
                Company Overview
              </h2>
              <p className="text-sm sm:text-base">
                Accounting Lab is a cloud-based accounting and bookkeeping service designed to operate as a virtual finance department for startups and Small &amp; Medium Enterprises (SMEs) across Sri Lanka.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-xl text-[var(--text-main)]">
                About Accounting Lab
              </h2>
              <p className="text-sm sm:text-base">
                We help business owners keep daily records organized, manage payroll workflows, generate clear financial reports, and gain practical visibility into business performance—without the cost of building a full in-house finance team from day one.
              </p>
            </div>
          </div>

          <p className="text-xs text-[var(--text-muted)] pt-4 border-t border-[var(--border-color)]">
            Final company descriptions, service claims, and official profile copy are confirmed with the client prior to publication.
          </p>
        </section>

        {/* 2. POWERED BY ACCFINZ INTERNATIONAL PVT LTD BAND */}
        <section className="rounded-3xl bg-[var(--color-primary)] text-white p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 animate-fade-up-delay-1 shadow-sm">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/90">
              <Building2 size={16} />
              <span>Powered by AccFinz International Pvt Ltd</span>
            </div>
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
              Strong Foundational Backing &amp; Professional Standards
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Accounting Lab is powered by AccFinz International Pvt Ltd, bringing structured financial governance, reliable service delivery, and modern cloud accounting support to Sri Lankan entrepreneurs and SMEs.
            </p>
          </div>

          <Link
            href="/services"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0F172A] font-semibold text-xs sm:text-sm hover:-translate-y-0.5 transition-transform"
          >
            <span>Explore Services</span>
            <ArrowUpRight size={16} />
          </Link>
        </section>

        {/* 3. MISSION & VISION */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-up-delay-2">
          {missionVision.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-8 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] flex items-center justify-center text-[var(--color-accent)]">
                  <Icon size={21} />
                </div>
                <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </section>

        {/* 4. OUR BUSINESS APPROACH */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Layers size={22} className="text-[var(--color-accent)]" />
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
              Our Business Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {businessApproach.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 space-y-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/50 hover:shadow-md"
              >
                <h3 className="font-[family-name:var(--font-manrope)] font-bold text-lg text-[var(--color-accent)]">
                  {item.step}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. OUR VALUES & WHY BUSINESSES CHOOSE US */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-8 space-y-5 transition-all duration-300 hover:shadow-md">
            <div className="flex items-center gap-2.5 text-[var(--color-accent)]">
              <Award size={22} />
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl text-[var(--text-main)]">
                Our Values
              </h2>
            </div>
            <ul className="space-y-3.5">
              {ourValues.map((val) => (
                <li key={val} className="flex items-center gap-3 text-sm sm:text-base">
                  <CheckCircle2 size={18} className="text-[var(--color-accent)] shrink-0" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-8 space-y-5 transition-all duration-300 hover:shadow-md">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl">
              Why Businesses Choose Us
            </h2>
            <ul className="space-y-3.5">
              {whyChooseUs.map((reason) => (
                <li key={reason} className="flex items-center gap-3 text-sm sm:text-base">
                  <CheckCircle2 size={18} className="text-[var(--color-accent)] shrink-0" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. CALL-TO-ACTION */}
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
              Looking for a Dependable Virtual Finance Partner?
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Book a consultation with Accounting Lab to discuss your bookkeeping, payroll, and reporting needs.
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
