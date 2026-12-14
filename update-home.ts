import * as fs from 'fs';
import * as path from 'path';

const homeFiles: Record<string, string> = {
  'src/app/layout.tsx': `import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import "../styles/theme.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Accounting Lab | Your Virtual Finance Department",
  description:
    "Cloud accounting, bookkeeping, payroll management, and financial reporting for startups and SMEs in Sri Lanka. Powered by AccFinz International Pvt Ltd.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={\`\${inter.variable} \${manrope.variable}\`}>
      <body className="font-[family-name:var(--font-inter)] antialiased bg-[var(--bg-main)] text-[var(--text-main)] transition-colors duration-200">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="accounting-lab-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
`,

  'src/app/(public)/page.tsx': `import Link from "next/link";
import {
  BookOpen,
  Users,
  PieChart,
  TrendingUp,
  Cloud,
  ShieldCheck,
  CheckCircle2,
  Building2,
  ArrowRight,
  Quote,
} from "lucide-react";

const coreServices = [
  {
    title: "Bookkeeping",
    slug: "bookkeeping",
    desc: "Daily financial transaction recording, income/expense tracking, and organized ledger maintenance.",
    icon: BookOpen,
  },
  {
    title: "Payroll Management",
    slug: "payroll-management",
    desc: "Accurate salary processing support, payroll calculations, reporting, and statutory support.",
    icon: Users,
  },
  {
    title: "Financial Reporting",
    slug: "financial-reporting",
    desc: "Clear Profit & Loss, Balance Sheet, Cash Flow reports, and financial performance summaries.",
    icon: PieChart,
  },
  {
    title: "Management Accounts",
    slug: "management-accounts",
    desc: "Monthly management accounts, budget monitoring, and actionable financial insights.",
    icon: TrendingUp,
  },
  {
    title: "Cloud Accounting Support",
    slug: "cloud-accounting-support",
    desc: "Cloud setup assistance, digital record management, and real-time financial visibility.",
    icon: Cloud,
  },
];

const whyChooseUs = [
  "Professional financial support",
  "Reliable bookkeeping processes",
  "Business-focused financial insights",
  "Flexible service solutions",
  "Technology-enabled accounting processes",
];

const industries = [
  "Startups",
  "SMEs",
  "Retail Businesses",
  "Hospitality Businesses",
  "Professional Service Providers",
];

const howItWorks = [
  { step: "01", title: "Initial Consultation", text: "Understand your business goals and accounting requirements." },
  { step: "02", title: "Business Assessment", text: "Evaluate financial workflows and reporting needs." },
  { step: "03", title: "Onboarding", text: "Collect necessary business information securely." },
  { step: "04", title: "Accounting Setup", text: "Configure cloud workflows and structured financial records." },
  { step: "05", title: "Ongoing Financial Support", text: "Deliver continuous bookkeeping, reporting, and guidance." },
];

const testimonials = [
  {
    quote:
      "Accounting Lab gave our growing team clear monthly numbers without the overhead of a full-time finance department.",
    client: "Kasun Perera",
    business: "LankaTech Solutions (Pvt) Ltd",
  },
  {
    quote:
      "Their structured bookkeeping and timely reporting helped us stay organized while focusing on expanding our operations.",
    client: "Nethmi Silva",
    business: "Ceylon Craft Retail",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-20 pb-16">
      {/* 2. Hero Section */}
      <section className="pt-14 pb-10 px-4">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-3 py-1 text-xs font-medium rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)]">
              Powered by AccFinz International Pvt Ltd • Sri Lanka
            </span>
            <h1 className="font-[family-name:var(--font-manrope)] font-bold text-4xl sm:text-5xl lg:text-[58px] leading-[1.12] tracking-tight">
              Your Virtual Finance Department.
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
              Cloud-based accounting, bookkeeping, payroll support, and financial reporting tailored for startups and SMEs across Sri Lanka.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/consultation"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-[var(--color-primary)] text-white hover:opacity-95 transition"
              >
                Book a Consultation
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border border-[var(--border-color)] bg-[var(--bg-card)] hover:opacity-90 transition"
              >
                Explore Services
              </Link>
            </div>
          </div>

          {/* Financial Dashboard Illustration Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Financial Snapshot</p>
                  <p className="font-[family-name:var(--font-manrope)] font-semibold text-lg">
                    Monthly Performance Overview
                  </p>
                </div>
                <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-[var(--color-highlight)] text-[#1A414B]">
                  Cloud Synced
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)]">
                  <p className="text-xs text-[var(--text-muted)]">Cash Flow Status</p>
                  <p className="font-[family-name:var(--font-manrope)] font-bold text-xl mt-1">Positive</p>
                </div>
                <div className="p-4 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)]">
                  <p className="text-xs text-[var(--text-muted)]">Ledger Accuracy</p>
                  <p className="font-[family-name:var(--font-manrope)] font-bold text-xl mt-1">Reconciled</p>
                </div>
              </div>
              <div className="space-y-2.5 pt-1">
                <div className="flex justify-between text-xs text-[var(--text-muted)]">
                  <span>Bookkeeping & Reporting</span>
                  <span>Up to Date</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[var(--bg-main)] overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-[var(--color-secondary)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Company Introduction */}
      <section className="px-4">
        <div className="container mx-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-[family-name:var(--font-manrope)] font-semibold text-2xl sm:text-3xl">
              Reliable Financial Structure for Growing Sri Lankan Businesses
            </h2>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Accounting Lab combines structured accounting practices with modern cloud workflows to give founders and business owners clarity, compliance confidence, and dependable financial reporting.
            </p>
          </div>
          <Link
            href="/about"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[var(--border-color)] hover:opacity-85 transition"
          >
            Learn More
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* 4. Core Services */}
      <section className="px-4">
        <div className="container mx-auto space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-[family-name:var(--font-manrope)] font-semibold text-3xl sm:text-[36px]">
              Core Services
            </h2>
            <p className="text-[var(--text-muted)]">
              End-to-end accounting and financial management support built around your business stage.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.slug}
                  href={\`/services/\${service.slug}\`}
                  className="group rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 hover:border-[var(--color-secondary)] transition flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] flex items-center justify-center text-[var(--color-secondary)]">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-[family-name:var(--font-manrope)] font-semibold text-xl">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">{service.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-secondary)]">
                    View Details <ArrowRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Accounting Lab? & 6. Industries We Serve */}
      <section className="px-4">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-8 space-y-5">
            <div className="flex items-center gap-2.5 text-[var(--color-secondary)]">
              <ShieldCheck size={22} />
              <h2 className="font-[family-name:var(--font-manrope)] font-semibold text-2xl text-[var(--text-main)]">
                Why Choose Accounting Lab?
              </h2>
            </div>
            <ul className="space-y-3.5">
              {whyChooseUs.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm sm:text-base">
                  <CheckCircle2 size={18} className="text-[var(--color-secondary)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-8 space-y-5">
            <div className="flex items-center gap-2.5 text-[var(--color-secondary)]">
              <Building2 size={22} />
              <h2 className="font-[family-name:var(--font-manrope)] font-semibold text-2xl text-[var(--text-main)]">
                Industries We Serve
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              {industries.map((industry) => (
                <Link
                  key={industry}
                  href="/industries"
                  className="px-4 py-2.5 rounded-xl text-sm font-medium border border-[var(--border-color)] bg-[var(--bg-main)] hover:border-[var(--color-secondary)] transition"
                >
                  {industry}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. How It Works */}
      <section className="px-4">
        <div className="container mx-auto space-y-8">
          <h2 className="font-[family-name:var(--font-manrope)] font-semibold text-3xl sm:text-[36px]">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {howItWorks.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 space-y-2"
              >
                <span className="text-xs font-bold tracking-wider text-[var(--color-accent)]">
                  STEP {item.step}
                </span>
                <h3 className="font-[family-name:var(--font-manrope)] font-semibold text-lg">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Client Testimonials */}
      <section className="px-4">
        <div className="container mx-auto space-y-8">
          <h2 className="font-[family-name:var(--font-manrope)] font-semibold text-3xl sm:text-[36px]">
            Client Testimonials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.client}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 space-y-4"
              >
                <Quote size={22} className="text-[var(--color-secondary)]" />
                <p className="text-sm sm:text-base leading-relaxed">“{t.quote}”</p>
                <div className="pt-2 border-t border-[var(--border-color)]">
                  <p className="font-semibold text-sm">{t.client}</p>
                  <p className="text-xs text-[var(--text-muted)]">{t.business}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Call-to-Action */}
      <section className="px-4">
        <div className="container mx-auto rounded-2xl border border-[var(--border-color)] bg-[var(--color-primary)] text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl sm:text-4xl">
              Ready to Simplify Your Business Finances?
            </h2>
            <p className="text-sm sm:text-base text-white/85">
              Speak with Accounting Lab to set up structured bookkeeping, payroll, and reporting for your business.
            </p>
          </div>
          <Link
            href="/consultation"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-[var(--color-accent)] text-[#101F35] hover:opacity-95 transition"
          >
            Get a Consultation
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
`,
};

for (const [filePath, content] of Object.entries(homeFiles)) {
  const fullPath = path.join(process.cwd(), filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Updated:', filePath);
}
