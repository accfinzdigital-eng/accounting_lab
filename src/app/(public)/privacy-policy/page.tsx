import Link from "next/link";
import { Shield, ArrowLeft, ArrowRight } from "lucide-react";

const sections = [
  {
    title: "1. Who We Are",
    body: "Accounting Lab is a cloud accounting, bookkeeping, payroll support, and financial reporting service operated under AccFinz International Pvt Ltd. This Privacy Policy explains how we handle information submitted through our website.",
  },
  {
    title: "2. Information We Collect",
    body: "When you submit a contact inquiry or consultation request, we collect the details you voluntarily provideâ€”such as your full name, work email address, phone number, business or company name, industry sector, selected service, and message or notes about your requirements.",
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
    body: "If you have questions about how your information is handled or wish to update or remove an inquiry record, please reach out via our Contact Us page or email accfinz.digital@gmail.com.",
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
            <span>Privacy Policy â€¢ Accounting Lab</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-4xl tracking-tight">
            Privacy Policy
          </h1>

          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Accounting Lab (AccFinz International Pvt Ltd) â€¢ Last Updated: 2026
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
