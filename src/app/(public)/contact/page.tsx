'use client';

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Globe,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  CalendarCheck,
} from "lucide-react";

const contactDetails = [
  {
    label: "Location",
    value: "Colombo, Sri Lanka",
    sub: "Serving startups & SMEs island-wide",
    icon: MapPin,
  },
  {
    label: "Email",
    value: "accfinz.digital@gmail.com",
    sub: "General inquiries & support",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "070 112 8339",
    sub: "Call or WhatsApp during business hours",
    icon: Phone,
  },
  {
    label: "Business Hours",
    value: "Mon – Fri, 9:00 AM – 5:30 PM",
    sub: "Sri Lanka Standard Time (IST / +05:30)",
    icon: Clock,
  },
];

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    setFeedbackMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          companyName,
          subject,
          message,
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setFeedbackMsg(
        "Thank you for reaching out to Accounting Lab. Your message has been received and our team will respond shortly."
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setCompanyName("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedbackMsg(
        "Unable to submit right now. Please verify your details or email accfinz.digital@gmail.com directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-14 py-12 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* 1. HEADER SECTION */}
        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-11 space-y-5 animate-fade-up shadow-2xs">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-medium text-[var(--text-muted)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span>Contact Us • Accounting Lab</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-5xl leading-[1.12] tracking-tight max-w-3xl">
            Get in Touch With Accounting Lab
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
            Have a question about cloud bookkeeping, payroll management, financial reporting, or management accounts for your business? Send us a message or book a consultation.
          </p>

          <div className="pt-1 flex flex-wrap gap-3">
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
            >
              <CalendarCheck size={17} />
              <span>Book a Consultation Instead</span>
            </Link>
            <a
              href="https://web.facebook.com/AccountingLab/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] font-semibold text-sm hover:border-[var(--color-accent)]/60 transition-colors"
            >
              <Globe size={17} />
              <span>Facebook Page</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        {/* 2. CONTACT INFO CARDS + INQUIRY FORM */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-up-delay-1">
          {/* Left Column: Contact Information & AccFinz Note */}
          <div className="lg:col-span-5 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactDetails.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 flex items-start gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-accent)]/50 hover:shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                      <Icon size={18} />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        {item.label}
                      </p>
                      <p className="font-[family-name:var(--font-manrope)] font-bold text-sm sm:text-base">
                        {item.value}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">{item.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl bg-[var(--color-primary)] text-white p-6 space-y-2 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-white/80">
                Powered by AccFinz International Pvt Ltd
              </p>
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-lg">
                Dedicated Virtual Finance Support
              </h2>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                Official contact channels, office address details, and response commitments are confirmed with the client prior to launch.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-9 space-y-6 shadow-2xs">
            <div className="space-y-1">
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
                Send Us a Message
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                Fill out the form below and we will get back to you regarding your inquiry.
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
                  <label htmlFor="contact-name" className="block text-xs font-semibold">
                    Full Name <span className="text-[var(--color-accent)]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-semibold">
                    Email Address <span className="text-[var(--color-accent)]">*</span>
                  </label>
                  <input
                    id="contact-email"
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
                  <label htmlFor="contact-phone" className="block text-xs font-semibold">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 7X XXX XXXX"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-company" className="block text-xs font-semibold">
                    Business / Company Name
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Your business name"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="block text-xs font-semibold">
                  Subject <span className="text-[var(--color-accent)]">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="How can we help your business?"
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-semibold">
                  Message <span className="text-[var(--color-accent)]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your bookkeeping, payroll, reporting, or general question..."
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)] transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 disabled:opacity-60 transition-all cursor-pointer"
              >
                <Send size={16} />
                <span>{submitting ? "Sending Message..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
