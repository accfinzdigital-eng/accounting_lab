import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  HelpCircle,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/services";

export default function CloudAccountingSupportPage() {
  const service =
    SERVICES_DATA.find((s) => s.slug === "cloud-accounting-support") ??
    SERVICES_DATA[4];

  const otherServices = SERVICES_DATA.filter(
    (s) => s.slug !== "cloud-accounting-support"
  );

  return (
    <div className="relative pb-24 overflow-x-clip font-[family-name:var(--font-jakarta)]">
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

      {/* 1. CENTERED EDITORIAL HERO (NO CARTOON IMAGE) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 pb-14 text-center animate-fade-up">
        <div className="mb-6 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)]/80 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Services</span>
          </Link>
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-4">
          <Sparkles size={14} />
          <span>
            Service {service.num} • {service.tag}
          </span>
        </div>

        <h1 className="font-[family-name:var(--font-jakarta)] font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight">
          Cloud Accounting{" "}
          <span className="text-[var(--color-accent)]">Support.</span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl mx-auto mt-5 leading-relaxed">
          {service.introduction}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-7">
          <Link
            href={`/consultation?service=${encodeURIComponent(service.name)}`}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
          >
            <span>Book Cloud Setup Consultation</span>
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          <a
            href="https://wa.me/94777440265"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)]/80 font-semibold text-sm hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
          >
            <MessageCircle size={17} />
            <span>WhatsApp 077 744 0265</span>
          </a>
        </div>
      </section>

      {/* 2. NESTED OUTER BOX WITH KUTTY INNER BOXES (SCOPE & BENEFITS) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 animate-fade-up-delay-1">
        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[#0b2545] p-6 sm:p-10 space-y-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
                What&apos;s Included
              </p>
              <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-2xl sm:text-3xl text-[#0b2545]">
                Scope of Support &amp; Key Advantages
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Cloud size={15} className="text-[var(--color-accent)]" />
              <span>100% Cloud-Enabled Workflow</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Nested Box 1: Service Scope */}
            <div className="rounded-2xl border border-slate-200 bg-white text-[#0b2545] p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-orange-50 text-[var(--color-accent)] flex items-center justify-center">
                  <Cloud size={17} />
                </span>
                <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-lg text-[#0b2545]">
                  Service Scope
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-1">
                {service.scope.map((item, index) => (
                  <div
                    key={item}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 flex items-center gap-3"
                  >
                    <span className="font-[family-name:var(--font-jakarta)] font-extrabold text-xs text-[var(--color-accent)] tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="text-sm text-slate-700 font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Nested Box 2: Key Benefits */}
            <div className="rounded-2xl border border-slate-200 bg-white text-[#0b2545] p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-orange-50 text-[var(--color-accent)] flex items-center justify-center">
                  <ShieldCheck size={17} />
                </span>
                <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-lg text-[#0b2545]">
                  Business Benefits
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-1">
                {service.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[var(--color-accent)] shrink-0 mt-0.5"
                    />
                    <span className="text-sm text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Strip inside Outer Box: Ideal For */}
          <div className="rounded-2xl border border-slate-200 bg-white text-[#0b2545] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 shrink-0">
              <Users size={18} className="text-[var(--color-accent)]" />
              <span className="font-[family-name:var(--font-jakarta)] font-bold text-sm text-[#0b2545]">
                Best Suited For:
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {service.suitableFor.map((group) => (
                <span
                  key={group}
                  className="px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold"
                >
                  {group}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FREQUENTLY ASKED QUESTIONS & RELATED SERVICES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 space-y-12 animate-fade-up-delay-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* FAQs */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
              <HelpCircle size={15} />
              <span>Common Questions</span>
            </div>
            <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-2xl sm:text-3xl">
              Cloud Accounting FAQs
            </h2>

            <div className="space-y-3 pt-2">
              {service.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)]/85 p-5 space-y-2"
                >
                  <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-base">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Explore Other Services */}
          <div className="lg:col-span-5 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[#0b2545] p-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
              Other Capabilities
            </p>
            <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-xl text-[#0b2545]">
              Explore Related Services
            </h3>

            <div className="space-y-2.5 pt-1">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="group rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-center justify-between gap-3 hover:border-[var(--color-accent)] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-[family-name:var(--font-jakarta)] font-extrabold text-xs text-[var(--color-accent)] tabular-nums">
                      {other.num}
                    </span>
                    <span className="font-semibold text-sm text-[#0b2545] group-hover:text-[var(--color-accent)] transition-colors">
                      {other.name}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-slate-400 group-hover:text-[var(--color-accent)] transition-colors"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}