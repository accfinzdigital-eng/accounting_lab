import Link from 'next/link';
import { Globe, MessageCircle } from 'lucide-react';
import ThemeLogo from '@/components/ui/ThemeLogo';

export const SOCIAL_LINKS = {
  facebook: 'https://web.facebook.com/AccountingLab/',
  whatsapp: 'https://wa.me/94777440265',
};

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-card)] pt-14 pb-8 mt-16 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[var(--border-color)]">
        <div className="space-y-3">
          <Link href="/" className="inline-flex items-center gap-2.5 rounded-xl py-1">
            <ThemeLogo alt="Accounting Lab Logo" className="h-12 w-auto object-contain" />
            <span className="font-[family-name:var(--font-manrope)] font-extrabold text-xl tracking-tight leading-none">
              <span>Accounting</span>
              <span className="text-[var(--color-accent)]">Lab</span>
            </span>
          </Link>
          <p className="text-xs text-[var(--text-muted)]">Powered by AccFinz International Pvt Ltd</p>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            Your Virtual Finance Department. Cloud accounting, bookkeeping, payroll, and financial reporting for startups and SMEs in Sri Lanka.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Accounting Lab on Facebook"
              className="inline-flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-main)] hover:border-[var(--color-accent)] transition-colors"
            >
              <Globe size={15} />
              <span>Facebook</span>
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Accounting Lab on WhatsApp"
              className="inline-flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-main)] hover:border-[var(--color-accent)] transition-colors"
            >
              <MessageCircle size={15} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Quick Links</h4>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            <li><Link href="/about" className="hover:text-[var(--color-accent)] transition-colors">About Us</Link></li>
            <li><Link href="/industries" className="hover:text-[var(--color-accent)] transition-colors">Industries We Serve</Link></li>
            <li><Link href="/how-it-works" className="hover:text-[var(--color-accent)] transition-colors">How It Works</Link></li>
            <li><Link href="/resources" className="hover:text-[var(--color-accent)] transition-colors">Resources &amp; Blog</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--color-accent)] transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Services</h4>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            <li><Link href="/services/bookkeeping" className="hover:text-[var(--color-accent)] transition-colors">Bookkeeping</Link></li>
            <li><Link href="/services/payroll-management" className="hover:text-[var(--color-accent)] transition-colors">Payroll Management</Link></li>
            <li><Link href="/services/financial-reporting" className="hover:text-[var(--color-accent)] transition-colors">Financial Reporting</Link></li>
            <li><Link href="/services/management-accounts" className="hover:text-[var(--color-accent)] transition-colors">Management Accounts</Link></li>
            <li><Link href="/services/cloud-accounting-support" className="hover:text-[var(--color-accent)] transition-colors">Cloud Accounting Support</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Get Started</h4>
          <p className="text-sm text-[var(--text-muted)]">Colombo, Sri Lanka</p>
          <p className="text-sm text-[var(--text-muted)]">accfinz.digital@gmail.com</p>
          <Link
            href="/consultation"
            className="inline-block mt-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-fg)] hover:opacity-95 transition"
          >
            Request a Consultation
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[var(--text-muted)]">
        <p>© 2026 Accounting Lab (AccFinz International Pvt Ltd). All rights reserved.</p>
        <div className="flex gap-5">
          <Link href="/privacy-policy" className="hover:text-[var(--color-accent)] transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-[var(--color-accent)] transition-colors">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}