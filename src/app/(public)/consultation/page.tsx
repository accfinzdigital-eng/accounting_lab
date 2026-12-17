'use client';

import { useState, useEffect, FormEvent, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  AlertCircle,
  Send,
  ArrowRight,
  Mail,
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
    desc: "We check your service selection, industry context, and current finance setup.",
  },
  {
    step: "02",
    title: "Consultation & Assessment",
    desc: "We discuss practical accounting, payroll, or cloud workflow improvements.",
  },
  {
    step: "03",
    title: "Tailored Onboarding Plan",
    desc: "We outline a clear monthly scope and onboarding rhythm for your team.",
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

      {/* 1. SIMPLE CENTERED HERO */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-14 pb-12 text-center animate-fade-up">
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-3">
          Consultation • Accounting Lab
        </p>

        <h1 className="font-[family-name:var(--font-jakarta)] font-extrabold text-4xl sm:text-5xl leading-[1.1] tracking-tight">
          Request a Consultation for{" "}
          <span className="text-[var(--color-accent)]">Your Business.</span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-xl mx-auto mt-4 leading-relaxed">
          Share your business stage, service needs, and current setup so we can recommend a clean virtual finance workflow in Sri Lanka.
        </p>

        <div className="pt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)]/80 font-semibold text-sm hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
          >
            <span>Explore Services</span>
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)]/80 font-semibold text-sm hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
          >
            <span>How It Works</span>
          </Link>
        </div>
      </section>

      {/* 2. SIMPLE SPLIT: CONSULTATION FORM + CLEAN HAIRLINE STEPS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 border-t border-[var(--border-color)] animate-fade-up-delay-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-start">
          {/* Left: Clean Consultation Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)]/90 backdrop-blur-xs p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
                <CalendarCheck size={15} />
                <span>Consultation Request</span>
              </div>
              <h2 className="font-[family-name:var(--font-jakarta)] font-bold text-xl sm:text-2xl">
                Tell Us About Your Requirements
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                Fill in your details below and our team will reach out to schedule a session.
              </p>
            </div>

            {status === "success" && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex items-start gap-3 text-sm">
                <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {status === "error" && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 flex items-start gap-3 text-sm">
                <AlertCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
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
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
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
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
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
                    placeholder="070 112 8339"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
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
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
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
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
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
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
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
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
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
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
              >
                <Send size={15} />
                <span>{submitting ? "Submitting Request..." : "Request Consultation"}</span>
              </button>
            </form>
          </div>

          {/* Right: Simple Hairline Next Steps (No Heavy Stacked Boxes) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
                What Happens Next
              </p>
              <h2 className="font-[family-name:var(--font-jakarta)] font-bold text-xl sm:text-2xl">
                Simple, Focused Guidance
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                No complicated pitch—just a clear review of how we can support your finances.
              </p>
            </div>

            <div className="divide-y divide-[var(--border-color)] border-t border-b border-[var(--border-color)]">
              {nextSteps.map((item) => (
                <div key={item.step} className="py-4 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] tabular-nums">
                    Step {item.step} • {item.title}
                  </p>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs text-[var(--text-muted)] leading-relaxed">
              <p className="flex items-center gap-2 font-medium text-[var(--text-main)]">
                <Mail size={14} className="text-[var(--color-accent)]" />
                <span>accfinz.digital@gmail.com</span>
              </p>
              <p>
                Prefer sending a general question? Visit our{" "}
                <Link href="/contact" className="font-semibold text-[var(--color-accent)] hover:underline">
                  Contact page
                </Link>{" "}
                or call 070 112 8339.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ConsultationPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-5xl mx-auto py-16 px-4 sm:px-6 text-sm text-[var(--text-muted)]">
          Loading consultation form...
        </div>
      }
    >
      <ConsultationFormContent />
    </Suspense>
  );
}