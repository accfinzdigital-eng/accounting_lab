'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import ThemeSwitcher from '@/components/ui/ThemeSwitcher';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-card)]/95 backdrop-blur transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <span className="inline-flex items-center justify-center rounded-xl bg-white px-2.5 py-1.5 border border-[var(--border-color)] shadow-2xs transition-transform duration-300 group-hover:scale-[1.02]">
            <img
              src="/images/logo.png"
              alt="Accounting Lab - Cloud Accounting & Bookkeeping"
              className="h-10 w-auto object-contain"
            />
          </span>
          <span className="hidden sm:inline-block text-[11px] text-[var(--text-muted)] font-medium">
            Powered by AccFinz International
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-6 items-center text-sm font-medium">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-[var(--color-accent)] transition-colors duration-200"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/consultation"
            className="px-4 py-2.5 rounded-xl font-semibold bg-[var(--color-primary)] text-white hover:opacity-95 hover:-translate-y-0.5 transition-all duration-200"
          >
            Get a Consultation
          </Link>
          <ThemeSwitcher />
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeSwitcher />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="p-2 rounded-lg border border-[var(--border-color)]"
            aria-label="Toggle Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="lg:hidden border-t border-[var(--border-color)] bg-[var(--bg-card)] px-4 sm:px-6 py-5 space-y-3 animate-fade-up">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/consultation"
            onClick={() => setOpen(false)}
            className="block text-center py-3 rounded-xl font-semibold text-sm bg-[var(--color-primary)] text-white"
          >
            Get a Consultation
          </Link>
        </div>
      )}
    </header>
  );
}
