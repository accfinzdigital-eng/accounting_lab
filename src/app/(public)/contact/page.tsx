'use client';

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  CalendarCheck,
  MessageCircle,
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
    label: "Phone & WhatsApp",
    value: "070 112 8339 / 077 744 0265",
    sub: "Call or message during business hours",
    icon: Phone,
  },
  {
    label: "Business Hours",
    value: "Mon – Fri, 9:00 AM – 5:30 PM",
    sub: "Sri Lanka Standard Time (+05:30)",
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
          Contact • Accounting Lab
        </p>

        <h1 className="font-[family-name:var(--font-jakarta)] font-extrabold text-4xl sm:text-5xl leading-[1.1] tracking-tight">
          Get in Touch With{" "}
          <span className="text-[var(--color-accent)]">Our Team.</span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-xl mx-auto mt-4 leading-relaxed">
          Have a question about bookkeeping, payroll, financial reporting, or cloud workflows? Send us a message or schedule a quick consultation.
        </p>

        <div className="pt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/consultation"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 transition-opacity"
          >
            <CalendarCheck size={16} />
            <span>Book a Consultation</span>
          </Link>

          <a
            href="https://wa.me/94701128339"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)]/80 font-semibold text-sm hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
          >
            <MessageCircle size={16} />
            <span>WhatsApp 070 112 8339</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      {/* 2. SIMPLE SPLIT: DIRECT CONTACT INFO + CLEAN INQUIRY FORM */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 border-t border-[var(--border-color)] animate-fade-up-delay-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-start">
          {/* Left: Clean Hairline Contact Info (No Heavy Stacked Boxes) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1.5">
              <h2 className="font-[family-name:var(--font-jakarta)] font-bold text-xl sm:text-2xl">
                Direct Contact Details
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                Reach out directly via email, phone, or WhatsApp.
              </p>
            </div>

            <div className="divide-y divide-[var(--border-color)] border-t border-b border-[var(--border-color)]">
              {contactDetails.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="py-4 flex items-start gap-3.5">
                    <Icon
                      size={18}
                      className="text-[var(--color-accent)] shrink-0 mt-1"
                    />
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        {item.label}
                      </p>
                      <p className="font-[family-name:var(--font-jakarta)] font-bold text-sm sm:text-base">
                        {item.value}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">{item.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Accounting Lab operates as a virtual finance partner for startups and SMEs across Sri Lanka, powered by AccFinz International Pvt Ltd.
            </p>
          </div>

          {/* Right: Simple Clean Contact Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)]/90 backdrop-blur-xs p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <h2 className="font-[family-name:var(--font-jakarta)] font-bold text-xl sm:text-2xl">
                Send Us a Message
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                Fill in your details below and we will respond promptly.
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
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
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
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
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
                    placeholder="070 112 8339"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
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
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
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
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-semibold">
                  Message <span className="text-[var(--color-accent)]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your bookkeeping, payroll, reporting, or general question..."
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
              >
                <Send size={15} />
                <span>{submitting ? "Sending Message..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}