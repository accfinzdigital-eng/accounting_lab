'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';

interface ThemeLogoProps {
  className?: string;
  alt?: string;
}

export default function ThemeLogo({
  className = 'h-10 w-auto object-contain',
  alt = 'Accounting Lab - Cloud Accounting & Bookkeeping',
}: ThemeLogoProps) {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && (theme === 'system' ? resolvedTheme : theme) === 'dark';
  const src = isDark ? '/images/logo-dark.png' : '/images/logo-light.png';

  return (
    <img
      src={src}
      alt={alt}
      className={className}
    />
  );
}