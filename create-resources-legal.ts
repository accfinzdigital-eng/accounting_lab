import * as fs from 'fs';
import * as path from 'path';

const pages: Record<string, string> = {
  'src/app/(public)/resources/page.tsx': `import Link from "next/link";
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
`,

  'src/app/(public)/privacy-policy/page.tsx': `import Link from "next/link";
import { Shield, ArrowLeft, ArrowRight } from "lucide-react";

const sections = [
  {
    title: "1. Who We Are",
    body: "Accounting Lab is a cloud accounting, bookkeeping, payroll support, and financial reporting service operated under AccFinz International Pvt Ltd. This Privacy Policy explains how we handle information submitted through our website.",
  },
  {
    title: "2. Information We Collect",
    body: "When you submit a contact inquiry or consultation request, we collect the details you voluntarily provide—such as your full name, work email address, phone number, business or company name, industry sector, selected service, and message or notes about your requirements.",
  },
  {
    title: "3. How We Use Your Information",
    body: "We use your submitted information to respond to inquiries, scope and schedule consultations, assess your bookkeeping or financial reporting requirements, and communicate regarding potential or active services.",
  },
  {
    title: "4. Confidentiality & Data Handling",
    body: "Business and financial inquiries shared with Accounting Lab are treated with care and used strictly for communication, assessment, and agreed service delivery. We do not sell your personal or business contact details to third parties.",
  },
  {
    title: "5. Retention & Updates",
    body: "Inquiry records are retained only as long as reasonably needed for communication, service follow-up, or applicable record-keeping obligations. We may update this policy periodically as our website and services evolve.",
  },
  {
    title: "6. Contacting Us About Privacy",
    body: "If you have questions about how your information is handled or wish to update or remove an inquiry record, please reach out via our Contact Us page or email info@accountinglab.lk.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="space-y-12 py-12 pb-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="animate-fade-up">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--color-accent)] transition-colors"
          >
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </Link>
        </div>

        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-11 space-y-4 animate-fade-up shadow-2xs">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-medium text-[var(--color-accent)]">
            <Shield size={14} />
            <span>Privacy Policy • Accounting Lab</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-4xl tracking-tight">
            Privacy Policy
          </h1>

          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Accounting Lab (AccFinz International Pvt Ltd) • Last Updated: 2026
          </p>

          <p className="text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border-color)]">
            Final legal wording and jurisdiction disclosures are reviewed and confirmed with the client prior to publication.
          </p>
        </section>

        <section className="space-y-5 animate-fade-up-delay-1">
          {sections.map((sec) => (
            <div
              key={sec.title}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-7 space-y-2"
            >
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-lg sm:text-xl">
                {sec.title}
              </h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[var(--text-muted)]">
            Need to discuss your business requirements directly?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-semibold hover:border-[var(--color-accent)] transition-colors"
            >
              <span>Contact Us</span>
            </Link>
            <Link
              href="/consultation"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--color-accent)] text-white text-xs font-semibold hover:opacity-95 transition"
            >
              <span>Request a Consultation</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
`,

  'src/app/(public)/terms/page.tsx': `import Link from "next/link";
import { FileText, ArrowLeft, ArrowRight } from "lucide-react";

const termsSections = [
  {
    title: "1. Website Information Purpose",
    body: "Content on the Accounting Lab website—including service descriptions, industry notes, onboarding steps, and resource articles—is provided for general informational purposes to help startups and SMEs understand our virtual finance offerings.",
  },
  {
    title: "2. Scope of Services & Engagement",
    body: "Specific deliverables, reporting schedules, payroll support items, reconciliations, and timelines are governed by a separate written service scope or engagement agreement agreed upon during onboarding.",
  },
  {
    title: "3. Consultations & Inquiries",
    body: "Submitting a contact message or consultation request does not by itself create a formal accounting engagement or guarantee specific timelines until scope and onboarding terms are confirmed.",
  },
  {
    title: "4. Client Information Accuracy",
    body: "When engaging for accounting, bookkeeping, payroll, or reporting services, clients are responsible for providing accurate, complete, and timely underlying business records and information within the agreed workflow.",
  },
  {
    title: "5. Intellectual Property",
    body: "Website layout, text, branding, and original materials presented on this site belong to Accounting Lab / AccFinz International Pvt Ltd or their respective owners and may not be reproduced for commercial use without permission.",
  },
  {
    title: "6. Changes to Terms",
    body: "We may revise these Terms & Conditions from time to time. Continued use of the website after changes are published indicates acceptance of the updated terms.",
  },
];

export default function TermsPage() {
  return (
    <div className="space-y-12 py-12 pb-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="animate-fade-up">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--color-accent)] transition-colors"
          >
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </Link>
        </div>

        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-11 space-y-4 animate-fade-up shadow-2xs">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-medium text-[var(--color-accent)]">
            <FileText size={14} />
            <span>Terms &amp; Conditions • Accounting Lab</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-4xl tracking-tight">
            Terms &amp; Conditions
          </h1>

          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Accounting Lab (AccFinz International Pvt Ltd) • Last Updated: 2026
          </p>

          <p className="text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border-color)]">
            Final legal wording and jurisdiction disclosures are reviewed and confirmed with the client prior to publication.
          </p>
        </section>

        <section className="space-y-5 animate-fade-up-delay-1">
          {termsSections.map((sec) => (
            <div
              key={sec.title}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-7 space-y-2"
            >
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-lg sm:text-xl">
                {sec.title}
              </h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[var(--text-muted)]">
            Ready to start with an initial consultation?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-semibold hover:border-[var(--color-accent)] transition-colors"
            >
              <span>Contact Us</span>
            </Link>
            <Link
              href="/consultation"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--color-accent)] text-white text-xs font-semibold hover:opacity-95 transition"
            >
              <span>Request a Consultation</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
`
};

for (const [filePath, content] of Object.entries(pages)) {
  const fullPath = path.join(process.cwd(), filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Created:', filePath);
}
