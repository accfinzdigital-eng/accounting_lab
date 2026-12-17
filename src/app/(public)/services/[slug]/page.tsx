import Link from "next/link";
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
              href={`/consultation?service=${encodeURIComponent(service.name)}`}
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
        <section className="rounded-3xl bg-[var(--color-primary)] text-[var(--color-primary-fg)] p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl">
              Interested in {service.name}?
            </h2>
            <p className="text-sm text-white/85">
              Speak with Accounting Lab to tailor {service.name.toLowerCase()} support to your business operations.
            </p>
          </div>
          <Link
            href={`/consultation?service=${encodeURIComponent(service.name)}`}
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
