import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES_DATA } from "@/data/services";

export default function ServicesPage() {
  return (
    <div className="space-y-14 py-12 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* 1. HEADER SECTION */}
        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-11 space-y-5 animate-fade-up shadow-2xs">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-medium text-[var(--text-muted)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span>Services • Accounting Lab</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-bold text-3xl sm:text-5xl leading-[1.12] tracking-tight max-w-3xl">
            Cloud Accounting &amp; Financial Management Services
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
            Structured bookkeeping, payroll processing support, financial reporting, management accounts, and cloud accounting assistance for startups and SMEs in Sri Lanka.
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
              href="/how-it-works"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] font-semibold text-sm hover:border-[var(--color-accent)]/60 transition-colors"
            >
              <span>How It Works</span>
            </Link>
          </div>
        </section>

        {/* 2. SERVICES GRID */}
        <section className="space-y-6 animate-fade-up-delay-1">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">
                Our Offerings
              </p>
              <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-3xl mt-1">
                Core Accounting &amp; Finance Services
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Click any service to view scope, benefits &amp; FAQs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.slug}
                className="group rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/60 hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-[family-name:var(--font-manrope)] font-bold text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--color-accent)]">
                      {service.num}
                    </span>
                    <span className="text-xs text-[var(--text-muted)] font-medium">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-manrope)] font-bold text-xl group-hover:text-[var(--color-accent)] transition-colors">
                    {service.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <ul className="space-y-2 pt-1 border-t border-[var(--border-color)]">
                    {service.scope.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
                        <CheckCircle2 size={14} className="text-[var(--color-accent)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[var(--color-primary)] text-white hover:opacity-95 transition"
                  >
                    <span>View Details</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    href={`/consultation?service=${encodeURIComponent(service.name)}`}
                    className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    Consult →
                  </Link>
                </div>
              </div>
            ))}

            {/* 6th Tile: Tailored Package Card */}
            <div className="rounded-3xl bg-[var(--color-primary)] text-white p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  Flexible Combination
                </span>
                <h3 className="font-[family-name:var(--font-manrope)] font-bold text-xl">
                  Need a Custom Service Mix?
                </h3>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  Combine bookkeeping, payroll support, financial reporting, or cloud setup based on your business stage and monthly transaction volume.
                </p>
              </div>

              <div>
                <Link
                  href="/consultation"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0F172A] font-semibold text-xs sm:text-sm hover:-translate-y-0.5 transition-transform"
                >
                  <span>Get a Consultation</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
