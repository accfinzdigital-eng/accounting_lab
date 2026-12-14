import Link from "next/link";
import {
  MessageSquare,
  ClipboardCheck,
  FolderKey,
  Settings,
  RefreshCw,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Initial Consultation",
    icon: MessageSquare,
    summary:
      "We start with a focused conversation to understand your business model, current accounting setup, team size, and immediate priorities.",
    clientDoes: "Share a quick overview of your business and current finance routines.",
    labDoes: "Listen, ask targeted questions, and clarify how we can help.",
  },
  {
    step: "02",
    title: "Business Assessment",
    icon: ClipboardCheck,
    summary:
      "We review your transaction volume, existing records or spreadsheets, and reporting goals to identify gaps and recommend a practical scope.",
    clientDoes: "Provide context on current workflows, bank accounts, or payroll needs.",
    labDoes: "Assess bookkeeping, reporting, and cloud workflow requirements.",
  },
  {
    step: "03",
    title: "Onboarding",
    icon: FolderKey,
    summary:
      "Once the scope is agreed, we collect essential business details securely and establish clear communication and document handover routines.",
    clientDoes: "Share required onboarding details and agree on reporting cadence.",
    labDoes: "Set up secure onboarding checklists and service timelines.",
  },
  {
    step: "04",
    title: "Accounting Setup",
    icon: Settings,
    summary:
      "We structure your chart of accounts, organize digital workflows or cloud accounting setup, and align opening balances and categories.",
    clientDoes: "Confirm business categories, key accounts, and workflow preferences.",
    labDoes: "Configure structured accounting records and cloud workflows.",
  },
  {
    step: "05",
    title: "Ongoing Financial Support",
    icon: RefreshCw,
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
    <div className="space-y-14 py-12 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* 1. HERO HEADER */}
        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-11 space-y-5 animate-fade-up shadow-2xs">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-medium text-[var(--text-muted)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span>How It Works • Accounting Lab</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-5xl leading-[1.12] tracking-tight max-w-3xl">
            A Simple, Structured 5-Step Onboarding Process
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
            Getting started with a virtual finance department shouldn&apos;t feel overwhelming. Here is how Accounting Lab takes you from first conversation to ongoing financial clarity.
          </p>

          <div className="pt-1 flex flex-wrap gap-3">
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
            >
              <span>Start With Step 01: Consultation</span>
              <ArrowUpRight size={17} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] font-semibold text-sm hover:border-[var(--color-accent)]/60 transition-colors"
            >
              <span>View Services</span>
            </Link>
          </div>
        </section>

        {/* 2. STEP-BY-STEP WALKTHROUGH */}
        <section className="space-y-6 animate-fade-up-delay-1">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8 space-y-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-accent)]/50 hover:shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-primary)] text-white font-[family-name:var(--font-manrope)] font-bold text-sm flex items-center justify-center shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
                        Step {item.step}
                      </p>
                      <h2 className="font-[family-name:var(--font-manrope)] font-bold text-xl sm:text-2xl">
                        {item.title}
                      </h2>
                    </div>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] flex items-center justify-center text-[var(--color-accent)] self-start sm:self-auto">
                    <Icon size={19} />
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                  {item.summary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] p-4 space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      What You Do
                    </p>
                    <p className="text-xs sm:text-sm">{item.clientDoes}</p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] p-4 space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
                      What Accounting Lab Does
                    </p>
                    <p className="text-xs sm:text-sm">{item.labDoes}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* 3. WHAT TO EXPECT BAND */}
        <section className="rounded-3xl bg-[var(--color-primary)] text-white p-7 sm:p-10 space-y-6 animate-fade-up-delay-2 shadow-sm">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
              What You Can Expect Working With Us
            </h2>
            <p className="text-sm text-white/80">
              Predictable workflows, clear communication, and organized financial support built for Sri Lankan startups and SMEs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {expectations.map((exp) => (
              <div
                key={exp}
                className="rounded-2xl bg-white/10 border border-white/15 p-4 flex items-center gap-3 text-xs sm:text-sm font-medium"
              >
                <CheckCircle2 size={18} className="text-white shrink-0" />
                <span>{exp}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 4. CTA SECTION */}
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
              Ready to Begin With an Initial Consultation?
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Tell us about your business and we will guide you through the right next steps.
            </p>
          </div>
          <Link
            href="/consultation"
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
