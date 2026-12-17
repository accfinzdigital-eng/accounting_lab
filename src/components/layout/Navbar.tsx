'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import ThemeSwitcher from '@/components/ui/ThemeSwitcher';
import ThemeLogo from '@/components/ui/ThemeLogo';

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
    <header className="sticky top-3 z-40 px-4 sm:px-6 transition-colors">
      <div className="max-w-6xl mx-auto rounded-full border border-[var(--border-color)] bg-[var(--bg-main)]/90 backdrop-blur-md shadow-sm px-3 sm:px-5 h-16 sm:h-18 flex items-center justify-between gap-3">
        {/* Left: Logo + AccountingLab Brand Wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 shrink-0 pl-1 pr-2 py-1 rounded-full group transition-all duration-200"
        >
          <span className="inline-flex items-center justify-center rounded-full p-1 transition-transform duration-300 group-hover:scale-105">
            <ThemeLogo className="h-9 sm:h-10 w-auto object-contain" />
          </span>
          <span className="font-[family-name:var(--font-jakarta)] font-extrabold text-lg sm:text-xl tracking-tight leading-none">
            <span>Accounting</span>
            <span className="text-[var(--color-accent)]">Lab</span>
          </span>
        </Link>

        {/* Center/Right Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-1.5 text-[var(--text-main)]/85 hover:text-[var(--color-accent)] transition-colors duration-200"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Action Pill + Theme Switcher */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            href="/consultation"
            className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[var(--color-primary)] text-[var(--color-primary-fg)] hover:bg-[var(--color-accent)] hover:text-white transition-all duration-200"
          >
            Get a Consultation
          </Link>
          <ThemeSwitcher />
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden pr-1">
          <ThemeSwitcher />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="p-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-[#0b2545]"
            aria-label="Toggle Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Capsule Dropdown */}
      {open && (
        <div className="lg:hidden max-w-6xl mx-auto mt-2 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[#0b2545] shadow-md px-5 py-5 space-y-2.5">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2 px-3 rounded-xl text-sm font-semibold text-[#0b2545] hover:bg-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              href="/consultation"
              onClick={() => setOpen(false)}
              className="block text-center py-3 rounded-full font-semibold text-sm bg-[var(--color-accent)] text-white hover:opacity-95 transition"
            >
              Get a Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}