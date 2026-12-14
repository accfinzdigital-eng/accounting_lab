import * as fs from 'fs';
import * as path from 'path';

const files: Record<string, string> = {
  'src/data/services.ts': `export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface ServiceItem {
  slug: string;
  num: string;
  tag: string;
  name: string;
  shortDesc: string;
  introduction: string;
  benefits: string[];
  scope: string[];
  suitableFor: string[];
  faqs: ServiceFAQ[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: "bookkeeping",
    num: "01",
    tag: "Daily Ledgers",
    name: "Bookkeeping",
    shortDesc:
      "Daily financial transaction recording, income & expense tracking, reconciliation, and organized financial records.",
    introduction:
      "Structured, reliable bookkeeping forms the foundation of healthy business finances. Accounting Lab helps startups and SMEs across Sri Lanka maintain accurate daily records and organized financial information without spending hours managing spreadsheets.",
    benefits: [
      "Consistent, up-to-date financial records throughout the month",
      "Reduced year-end accounting backlog and rework",
      "Clear visibility into incoming revenue and operating expenses",
      "Organized financial trail ready for management review",
    ],
    scope: [
      "Recording daily financial transactions",
      "Maintaining financial records",
      "Income and expense tracking",
      "Bank reconciliation (subject to service scope)",
      "Maintaining organized financial information",
    ],
    suitableFor: [
      "Startups & early-stage founders",
      "Small & Medium Enterprises (SMEs)",
      "Retail & trading businesses",
      "Service & consulting firms",
    ],
    faqs: [
      {
        q: "How often are books updated?",
        a: "Update schedules are aligned with your service package and business volume, typically on a weekly or monthly cycle.",
      },
      {
        q: "Is bank reconciliation included?",
        a: "Bank reconciliation is included subject to the agreed service scope and account structure.",
      },
    ],
  },
  {
    slug: "payroll-management",
    num: "02",
    tag: "Team & Salaries",
    name: "Payroll Management",
    shortDesc:
      "Employee payroll calculations, salary processing support, structured payroll records, and reporting.",
    introduction:
      "Managing employee salaries accurately and on time builds team trust and operational stability. Accounting Lab supports payroll calculations, record keeping, and structured payroll reporting for growing teams.",
    benefits: [
      "Accurate monthly salary and deduction calculations",
      "Confidential, well-structured employee payroll records",
      "Clear monthly summaries for management approval",
      "Less administrative pressure on business owners",
    ],
    scope: [
      "Employee payroll calculations",
      "Salary processing support",
      "Payroll record management",
      "Payroll reporting",
      "Statutory payroll-related support, subject to agreed scope",
    ],
    suitableFor: [
      "Growing SMEs with regular staff",
      "Startups scaling their team",
      "Hospitality & retail employers",
      "Professional service agencies",
    ],
    faqs: [
      {
        q: "Does this include statutory payroll-related support?",
        a: "Yes, statutory payroll-related support can be included subject to the agreed service scope.",
      },
      {
        q: "How is employee data handled?",
        a: "Payroll details are handled strictly for agreed processing and reporting with controlled access.",
      },
    ],
  },
  {
    slug: "financial-reporting",
    num: "03",
    tag: "Core Statements",
    name: "Financial Reporting",
    shortDesc:
      "Profit and Loss reports, Balance Sheet reports, Cash Flow reports, and financial performance summaries.",
    introduction:
      "Clear financial statements turn raw transactions into a complete picture of business health. Accounting Lab prepares structured financial reports to support internal review, planning, and stakeholder communication.",
    benefits: [
      "Clear view of profitability, assets, liabilities, and cash movement",
      "Consistent report formatting across reporting periods",
      "Easier preparation for reviews with advisors or lenders",
      "Plain-English summaries alongside core statements",
    ],
    scope: [
      "Profit and Loss Reports",
      "Balance Sheet Reports",
      "Cash Flow Reports",
      "Financial performance summaries",
    ],
    suitableFor: [
      "SMEs tracking quarterly or annual performance",
      "Startups preparing updates for founders or investors",
      "Multi-branch or trading businesses",
    ],
    faqs: [
      {
        q: "Which core statements are provided?",
        a: "Core reporting covers Profit and Loss, Balance Sheet, Cash Flow reports, and financial performance summaries.",
      },
      {
        q: "Can reporting frequency match our business needs?",
        a: "Yes, reporting schedules are tailored during onboarding based on your requirements.",
      },
    ],
  },
  {
    slug: "management-accounts",
    num: "04",
    tag: "Decision Insights",
    name: "Management Accounts",
    shortDesc:
      "Monthly management accounts, business performance analysis, budget monitoring, and decision insights.",
    introduction:
      "Beyond periodic summaries, founders and managers need timely monthly numbers to steer operations. Management accounts highlight trends, cost pressures, and budget variances early.",
    benefits: [
      "Timely monthly financial insights for operational decisions",
      "Early visibility into expense spikes or margin shifts",
      "Structured comparison against planned budgets",
      "Practical support for growing leadership teams",
    ],
    scope: [
      "Monthly management accounts",
      "Business performance analysis",
      "Budget monitoring",
      "Financial insights for business decisions",
    ],
    suitableFor: [
      "Growth-stage SMEs",
      "Funded or scaling startups",
      "Businesses managing monthly budgets and targets",
    ],
    faqs: [
      {
        q: "How do management accounts differ from standard financial reports?",
        a: "Management accounts focus on monthly operational performance, budget tracking, and actionable insights for internal management.",
      },
    ],
  },
  {
    slug: "cloud-accounting-support",
    num: "05",
    tag: "Digital Workflows",
    name: "Cloud Accounting Support",
    shortDesc:
      "Cloud accounting setup assistance, digital financial record management, and workflow support.",
    introduction:
      "Moving away from scattered files and manual sheets to structured cloud workflows gives your team safer, faster access to financial information from anywhere.",
    benefits: [
      "Centralized digital financial records in the cloud",
      "Cleaner workflows between your team and Accounting Lab",
      "Reduced reliance on physical files or disconnected spreadsheets",
      "Scalable foundation as transaction volume grows",
    ],
    scope: [
      "Cloud accounting setup assistance",
      "Digital financial record management",
      "Accounting workflow support",
      "Financial information accessibility",
    ],
    suitableFor: [
      "Businesses adopting cloud accounting for the first time",
      "Remote or distributed teams",
      "Startups and SMEs modernizing finance workflows",
    ],
    faqs: [
      {
        q: "Do you help set up the cloud accounting workflow initially?",
        a: "Yes, cloud accounting setup assistance and workflow structuring are part of this service.",
      },
    ],
  },
];
`,

  'src/app/(public)/services/page.tsx': `import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES_DATA } from "@/data/services";

export default function ServicesPage() {
  return (
    <div className="space-y-14 py-12 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* 1. HEADER SECTION */}
        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-11 space-y-5 animate-fade-up shadow-2xs">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-medium text-[var(--text-muted)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span>Services • Accounting Lab</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-5xl leading-[1.12] tracking-tight max-w-3xl">
            Cloud Accounting &amp; Financial Management Services
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
            Structured bookkeeping, payroll processing support, financial reporting, management accounts, and cloud accounting assistance for startups and SMEs in Sri Lanka.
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
              href="/how-it-works"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] font-semibold text-sm hover:border-[var(--color-accent)]/60 transition-colors"
            >
              <span>How It Works</span>
            </Link>
          </div>
        </section>

        {/* 2. SERVICES GRID */}
        <section className="space-y-6 animate-fade-up-delay-1">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
                Our Offerings
              </p>
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl mt-1">
                Core Accounting &amp; Finance Services
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Click any service to view scope, benefits &amp; FAQs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.slug}
                className="group rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/60 hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-[family-name:var(--font-manrope)] font-bold text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--color-accent)]">
                      {service.num}
                    </span>
                    <span className="text-xs text-[var(--text-muted)] font-medium">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-manrope)] font-bold text-xl group-hover:text-[var(--color-accent)] transition-colors">
                    {service.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <ul className="space-y-2 pt-1 border-t border-[var(--border-color)]">
                    {service.scope.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
                        <CheckCircle2 size={14} className="text-[var(--color-accent)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <Link
                    href={\`/services/\${service.slug}\`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[var(--color-primary)] text-white hover:opacity-95 transition"
                  >
                    <span>View Details</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    href={\`/consultation?service=\${encodeURIComponent(service.name)}\`}
                    className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    Consult →
                  </Link>
                </div>
              </div>
            ))}

            {/* 6th Tile: Tailored Package Card */}
            <div className="rounded-3xl bg-[var(--color-primary)] text-white p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  Flexible Combination
                </span>
                <h3 className="font-[family-name:var(--font-manrope)] font-bold text-xl">
                  Need a Custom Service Mix?
                </h3>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  Combine bookkeeping, payroll support, financial reporting, or cloud setup based on your business stage and monthly transaction volume.
                </p>
              </div>

              <div>
                <Link
                  href="/consultation"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0F172A] font-semibold text-xs sm:text-sm hover:-translate-y-0.5 transition-transform"
                >
                  <span>Get a Consultation</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
`,

  'src/app/(public)/services/[slug]/page.tsx': `import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  HelpCircle,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/services";

export function generateStaticParams() {
  return SERVICES_DATA.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="space-y-14 py-12 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Back Navigation */}
        <div className="animate-fade-up">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--color-accent)] transition-colors"
          >
            <ArrowLeft size={15} />
            <span>Back to All Services</span>
          </Link>
        </div>

        {/* 1. SERVICE INTRODUCTION */}
        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-11 space-y-5 animate-fade-up shadow-2xs">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-medium text-[var(--color-accent)]">
            <span>Service {service.num}</span>
            <span className="text-[var(--text-muted)]">• {service.tag}</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-5xl leading-[1.12] tracking-tight">
            {service.name}
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-3xl leading-relaxed">
            {service.introduction}
          </p>

          <div className="pt-2">
            <Link
              href={\`/consultation?service=\${encodeURIComponent(service.name)}\`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
            >
              <span>Request a Consultation</span>
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>

        {/* 2. KEY BENEFITS & SERVICE SCOPE */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-up-delay-1">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-8 space-y-5 transition-all duration-300 hover:shadow-md">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl">
              Key Benefits
            </h2>
            <ul className="space-y-3.5">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm sm:text-base">
                  <CheckCircle2 size={18} className="text-[var(--color-accent)] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-8 space-y-5 transition-all duration-300 hover:shadow-md">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl">
              Service Scope
            </h2>
            <ul className="divide-y divide-[var(--border-color)]">
              {service.scope.map((item) => (
                <li
                  key={item}
                  className="py-3 first:pt-0 last:pb-0 text-sm sm:text-base flex items-center gap-3"
                >
                  <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. SUITABLE BUSINESS TYPES & FAQs */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-up-delay-2">
          <div className="lg:col-span-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-8 space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl">
              Suitable Business Types
            </h2>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {service.suitableFor.map((biz) => (
                <span
                  key={biz}
                  className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border border-[var(--border-color)] bg-[var(--bg-main)] transition-colors hover:border-[var(--color-accent)]/50"
                >
                  {biz}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-[var(--color-accent)]">
              <HelpCircle size={20} />
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl text-[var(--text-main)]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] p-4 sm:p-5 space-y-1.5"
                >
                  <h3 className="font-[family-name:var(--font-manrope)] font-bold text-sm sm:text-base">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. REQUEST A CONSULTATION CTA */}
        <section className="rounded-3xl bg-[var(--color-primary)] text-white p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
              Interested in {service.name}?
            </h2>
            <p className="text-sm text-white/85">
              Speak with Accounting Lab to tailor {service.name.toLowerCase()} support to your business operations.
            </p>
          </div>
          <Link
            href={\`/consultation?service=\${encodeURIComponent(service.name)}\`}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
          >
            <span>Request a Consultation</span>
            <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </div>
  );
}
`
};

for (const [filePath, content] of Object.entries(files)) {
  const fullPath = path.join(process.cwd(), filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Created:', filePath);
}
