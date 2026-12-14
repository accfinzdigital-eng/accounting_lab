import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import "../styles/theme.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "Accounting Lab | Your Virtual Finance Department",
  description: "Cloud accounting, bookkeeping, payroll management, and financial reporting for startups and SMEs in Sri Lanka. Powered by AccFinz International Pvt Ltd.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-[family-name:var(--font-inter)] antialiased bg-[var(--bg-main)] text-[var(--text-main)] transition-colors duration-200">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="accounting-lab-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
