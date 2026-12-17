import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Arimo } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import "../styles/theme.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
});

const arimo = Arimo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Accounting Lab | Your Virtual Finance Department",
  description:
    "Cloud accounting, bookkeeping, payroll management, and financial reporting for startups and SMEs in Sri Lanka. Powered by AccFinz International Pvt Ltd.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${arimo.variable}`}
    >
      <body className="font-[family-name:var(--font-jakarta)] antialiased bg-[var(--bg-main)] text-[var(--text-main)] transition-colors duration-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="accounting-lab-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}