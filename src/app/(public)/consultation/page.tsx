'use client';

import { useState, useEffect, FormEvent, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  AlertCircle,
  Send,
  ShieldCheck,
  Clock,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const serviceOptions = [
  "Bookkeeping",
  "Payroll Management",
  "Financial Reporting",
  "Management Accounts",
  "Cloud Accounting Support",
  "Complete Virtual Finance Setup (Multiple Services)",
];

const industryOptions = [
  "Startups",
  "SMEs",
  "Retail Businesses",
  "Hospitality Businesses",
  "Professional Service Providers",
  "Other Business Sector",
];

const businessStages = [
  "Early-Stage / Startup",
  "Growing SME (1 – 15 Staff)",
  "Established SME (16 – 50 Staff)",
  "Scaling Enterprise (50+ Staff)",
];

const nextSteps = [
  {
    step: "01",
    title: "We Review Your Details",
    desc: "We look at your service selection, industry context, and current finance setup.",
  },
  {
    step: "02",
    title: "Consultation & Assessment",
    desc: "We discuss your needs and identify practical accounting & workflow improvements.",
  },
  {
    step: "03",
    title: "Tailored Onboarding Plan",
    desc: "We outline a clear scope, onboarding steps, and monthly support rhythm.",
  },
];

function ConsultationFormContent() {
  const searchParams = useSearchParams();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("SMEs");
  const [service, setService] = useState("Bookkeeping");
  const [businessStage, setBusinessStage] = useState("Growing SME (1 – 15 Staff)");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");

  useEffect(() => {
    const queryService = searchParams.get("service");
    const queryIndustry = searchParams.get("industry");

    if (queryService && serviceOptions.includes(queryService)) {
      setService(queryService);
    }
    if (queryIndustry && industryOptions.includes(queryIndustry)) {
      setIndustry(queryIndustry);
    }
  }, [searchParams]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    setFeedbackMsg("");

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          companyName,
          industry,
          service,
          businessStage,
          notes,
        }),
      });

      if (!res.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      setFeedbackMsg(
        "Your consultation request has been submitted to Accounting Lab. Our team will reach out to schedule your session."
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setCompanyName("");
      setNotes("");
    } catch {
      setStatus("error");
      setFeedbackMsg(
        "Unable to submit your consultation request right now. Please try again or email accfinz.digital@gmail.com."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-14 py-12 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* 1. HERO HEADER */}
        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-11 space-y-5 animate-fade-up shadow-2xs">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-medium text-[var(--text-muted)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span>Consultation Request • Accounting Lab</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-5xl leading-[1.12] tracking-tight max-w-3xl">
            Request a Consultation for Your Business
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
            Tell us about your business, current bookkeeping or payroll setup, and what you want to achieve. We will recommend a practical virtual finance setup for your startup or SME in Sri Lanka.
          </p>

          <div className="pt-1 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] font-semibold text-sm hover:border-[var(--color-accent)]/60 transition-colors"
            >
              <span>Review Services First</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] font-semibold text-sm hover:border-[var(--color-accent)]/60 transition-colors"
            >
              <span>See 5-Step Process</span>
            </Link>
          </div>
        </section>

        {/* 2. FORM + SIDEBAR GUIDANCE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-up-delay-1">
          {/* Left Column: Consultation Form */}
          <div className="lg:col-span-7 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-9 space-y-6 shadow-2xs">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
                <CalendarCheck size={15} />
                <span>Consultation Details</span>
              </div>
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
                Tell Us About Your Requirements
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                Share a few details so we can prepare a focused, relevant conversation.
              </p>
            </div>

            {status === "success" && (
              <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex items-start gap-3 text-sm">
                <CheckCircle2 size={19} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {status === "error" && (
              <div className="rounded-2xl border border-red-500/40 bg-red-500/10 p-4 flex items-start gap-3 text-sm">
                <AlertCircle size={19} className="text-red-500 shrink-0 mt-0.5" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="consult-name" className="block text-xs font-semibold">
                    Full Name <span className="text-[var(--color-accent)]">*</span>
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="consult-email" className="block text-xs font-semibold">
                    Work Email <span className="text-[var(--color-accent)]">*</span>
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.lk"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="consult-phone" className="block text-xs font-semibold">
                    Phone / WhatsApp <span className="text-[var(--color-accent)]">*</span>
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 7X XXX XXXX"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="consult-company" className="block text-xs font-semibold">
                    Business / Company Name <span className="text-[var(--color-accent)]">*</span>
                  </label>
                  <input
                    id="consult-company"
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Your business name"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="consult-service" className="block text-xs font-semibold">
                    Primary Service Needed
                  </label>
                  <select
                    id="consult-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
                  >
                    {serviceOptions.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="consult-industry" className="block text-xs font-semibold">
                    Industry Sector
                  </label>
                  <select
                    id="consult-industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
                  >
                    {industryOptions.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="consult-stage" className="block text-xs font-semibold">
                  Business Stage / Size
                </label>
                <select
                  id="consult-stage"
                  value={businessStage}
                  onChange={(e) => setBusinessStage(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
                >
                  {businessStages.map((stg) => (
                    <option key={stg} value={stg}>
                      {stg}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="consult-notes" className="block text-xs font-semibold">
                  Current Setup &amp; Goals
                </label>
                <textarea
                  id="consult-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Briefly share your current bookkeeping method, monthly payroll/reporting needs, or preferred contact time..."
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 disabled:opacity-60 transition-all cursor-pointer"
              >
                <Send size={16} />
                <span>{submitting ? "Submitting Request..." : "Request Consultation"}</span>
              </button>
            </form>
          </div>

          {/* Right Column: What Happens Next */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[var(--color-primary)] text-white p-7 space-y-5 shadow-sm">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/80">
                <Sparkles size={15} />
                <span>What Happens Next</span>
              </div>

              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl">
                Clear, No-Pressure Guidance
              </h2>

              <div className="space-y-4">
                {nextSteps.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                      Step {item.step} • {item.title}
                    </p>
                    <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <ShieldCheck size={20} className="text-[var(--color-accent)] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-[family-name:var(--font-manrope)] font-bold text-base">
                    Confidential &amp; Tailored Scope
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    Powered by AccFinz International Pvt Ltd. Every consultation is scoped around your actual business stage, without one-size-fits-all clutter.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-[var(--border-color)]">
                <Clock size={20} className="text-[var(--color-accent)] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-[family-name:var(--font-manrope)] font-bold text-base">
                    Prefer a General Message?
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                    Visit our{" "}
                    <Link href="/contact" className="font-semibold text-[var(--color-accent)] hover:underline">
                      Contact Us
                    </Link>{" "}
                    page or email <span className="font-medium text-[var(--text-main)]">accfinz.digital@gmail.com</span>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function ConsultationPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto py-16 px-4 sm:px-6 text-sm text-[var(--text-muted)]">
          Loading consultation form...
        </div>
      }
    >
      <ConsultationFormContent />
    </Suspense>
  );
}
