import Link from "next/link";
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
