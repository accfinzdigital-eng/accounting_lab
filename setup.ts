import * as fs from 'fs';
import * as path from 'path';

const structure: Record<string, string> = {
  'prisma/schema.prisma': `generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Role {
  id          Int         @id @default(autoincrement())
  roleName    String      @unique @map("role_name")
  permissions Json
  users       AdminUser[]

  @@map("roles")
}

model AdminUser {
  id           Int           @id @default(autoincrement())
  fullName     String        @map("full_name")
  email        String        @unique
  passwordHash String        @map("password_hash")
  roleId       Int           @map("role_id")
  status       String        @default("ACTIVE")
  createdAt    DateTime      @default(now()) @map("created_at")
  updatedAt    DateTime      @updatedAt @map("updated_at")
  role         Role          @relation(fields: [roleId], references: [id])
  blogPosts    BlogPost[]
  activityLogs ActivityLog[]

  @@map("admin_users")
}

model Service {
  id               Int      @id @default(autoincrement())
  serviceName      String   @map("service_name")
  slug             String   @unique
  shortDescription String   @map("short_description")
  fullDescription  String   @map("full_description") @db.Text
  imageUrl         String?  @map("image_url")
  status           String   @default("PUBLISHED")
  createdAt        DateTime @default(now()) @map("created_at")
  updatedAt        DateTime @updatedAt @map("updated_at")

  @@map("services")
}

model Industry {
  id           Int     @id @default(autoincrement())
  industryName String  @map("industry_name")
  slug         String  @unique
  description  String  @db.Text
  imageUrl     String? @map("image_url")
  status       String  @default("PUBLISHED")

  @@map("industries")
}

model Enquiry {
  id           Int      @id @default(autoincrement())
  fullName     String   @map("full_name")
  businessName String?  @map("business_name")
  email        String
  phone        String
  subject      String
  message      String   @db.Text
  status       String   @default("NEW")
  adminNotes   String?  @map("admin_notes") @db.Text
  createdAt    DateTime @default(now()) @map("created_at")
  updatedAt    DateTime @updatedAt @map("updated_at")

  @@map("enquiries")
}

model ConsultationRequest {
  id                     Int      @id @default(autoincrement())
  fullName               String   @map("full_name")
  businessName           String   @map("business_name")
  email                  String
  phone                  String
  businessType           String   @map("business_type")
  requiredService        String   @map("required_service")
  preferredContactMethod String   @map("preferred_contact_method")
  additionalInformation  String?  @map("additional_information") @db.Text
  status                 String   @default("NEW")
  createdAt              DateTime @default(now()) @map("created_at")

  @@map("consultation_requests")
}

model BlogCategory {
  id           Int        @id @default(autoincrement())
  categoryName String     @map("category_name")
  slug         String     @unique
  description  String?    @db.Text
  posts        BlogPost[]

  @@map("blog_categories")
}

model BlogPost {
  id             Int          @id @default(autoincrement())
  title          String
  slug           String       @unique
  excerpt        String       @db.Text
  content        String       @db.Text
  featuredImage  String?      @map("featured_image")
  categoryId     Int          @map("category_id")
  authorId       Int          @map("author_id")
  seoTitle       String?      @map("seo_title")
  seoDescription String?      @map("seo_description")
  status         String       @default("DRAFT")
  publishedAt    DateTime?    @map("published_at")
  createdAt      DateTime     @default(now()) @map("created_at")
  updatedAt      DateTime     @updatedAt @map("updated_at")
  category       BlogCategory @relation(fields: [categoryId], references: [id])
  author         AdminUser    @relation(fields: [authorId], references: [id])

  @@map("blog_posts")
}

model Testimonial {
  id             Int      @id @default(autoincrement())
  clientName     String   @map("client_name")
  businessName   String   @map("business_name")
  testimonial    String   @db.Text
  imageUrl       String?  @map("image_url")
  approvalStatus String   @default("PENDING") @map("approval_status")
  displayOrder   Int      @default(0) @map("display_order")
  createdAt      DateTime @default(now()) @map("created_at")

  @@map("testimonials")
}

model WebsiteSetting {
  id           Int      @id @default(autoincrement())
  settingKey   String   @unique @map("setting_key")
  settingValue String   @map("setting_value") @db.Text
  updatedAt    DateTime @updatedAt @map("updated_at")

  @@map("website_settings")
}

model ContactInformation {
  id               Int     @id @default(autoincrement())
  email            String
  phone            String
  whatsappNumber   String? @map("whatsapp_number")
  address          String? @db.Text
  facebookUrl      String? @map("facebook_url")
  linkedinUrl      String? @map("linkedin_url")
  otherSocialLinks Json?   @map("other_social_links")

  @@map("contact_information")
}

model ActivityLog {
  id          Int       @id @default(autoincrement())
  adminId     Int       @map("admin_id")
  action      String
  description String    @db.Text
  createdAt   DateTime  @default(now()) @map("created_at")
  admin       AdminUser @relation(fields: [adminId], references: [id])

  @@map("activity_logs")
}
`,
  'src/lib/prisma.ts': `import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
`,
  'src/styles/theme.css': `:root {
  --bg-main: #F5FBE7;
  --color-primary: #215E60;
  --color-secondary: #1A414B;
  --color-accent: #FF7F2D;
  --color-highlight: #FFDC7F;
  --bg-card: #FFFFFF;
  --text-main: #1A414B;
  --text-muted: #64777A;
  --border-color: #E1E9DC;
}

.dark {
  --bg-main: #101F35;
  --color-primary: #17325B;
  --color-secondary: #227B91;
  --color-accent: #7CB8CD;
  --color-highlight: #FFDC7F;
  --bg-card: #1B304A;
  --text-main: #F5F8FC;
  --text-muted: #B7C6D6;
  --border-color: #30445D;
}
`,
  'src/app/(public)/layout.tsx': `import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-main)]">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
`,
  'src/app/(public)/about/page.tsx': `export default function AboutPage() {
  return <div className="container mx-auto py-16 px-4"><h1>About Accounting Lab - Powered by AccFinz International Pvt Ltd</h1></div>;
}`,
  'src/app/(public)/services/page.tsx': `export default function ServicesPage() {
  return <div className="container mx-auto py-16 px-4"><h1>Our Cloud Accounting & Financial Services</h1></div>;
}`,
  'src/app/(public)/services/[slug]/page.tsx': `export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <div className="container mx-auto py-16 px-4"><h1>Service: {slug}</h1></div>;
}`,
  'src/app/(public)/industries/page.tsx': `export default function IndustriesPage() {
  return <div className="container mx-auto py-16 px-4"><h1>Industries We Serve in Sri Lanka</h1></div>;
}`,
  'src/app/(public)/how-it-works/page.tsx': `export default function HowItWorksPage() {
  return <div className="container mx-auto py-16 px-4"><h1>How Accounting Lab Works</h1></div>;
}`,
  'src/app/(public)/resources/page.tsx': `export default function ResourcesPage() {
  return <div className="container mx-auto py-16 px-4"><h1>Resources & Business Finance Blog</h1></div>;
}`,
  'src/app/(public)/resources/[slug]/page.tsx': `export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <div className="container mx-auto py-16 px-4"><h1>Article: {slug}</h1></div>;
}`,
  'src/app/(public)/contact/page.tsx': `export default function ContactPage() {
  return <div className="container mx-auto py-16 px-4"><h1>Contact Us</h1></div>;
}`,
  'src/app/(public)/consultation/page.tsx': `export default function ConsultationPage() {
  return <div className="container mx-auto py-16 px-4"><h1>Get a Free Consultation</h1></div>;
}`,
  'src/app/(public)/privacy-policy/page.tsx': `export default function PrivacyPolicyPage() {
  return <div className="container mx-auto py-16 px-4"><h1>Privacy Policy</h1></div>;
}`,
  'src/app/(public)/terms/page.tsx': `export default function TermsPage() {
  return <div className="container mx-auto py-16 px-4"><h1>Terms & Conditions</h1></div>;
}`,
  'src/app/admin/layout.tsx': `import React from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-[var(--bg-main)] text-[var(--text-main)]">
      <AdminSidebar />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}`,
  'src/app/admin/page.tsx': `export default function AdminDashboardOverview() {
  return <div><h1 className="text-2xl font-bold">Dashboard Overview</h1></div>;
}`,
  'src/app/admin/enquiries/page.tsx': `export default function AdminEnquiriesPage() {
  return <div><h1 className="text-2xl font-bold">Enquiry & Consultation Management</h1></div>;
}`,
  'src/app/admin/services/page.tsx': `export default function AdminServicesPage() {
  return <div><h1 className="text-2xl font-bold">Service Management</h1></div>;
}`,
  'src/app/admin/blog/page.tsx': `export default function AdminBlogPage() {
  return <div><h1 className="text-2xl font-bold">Blog Management</h1></div>;
}`,
  'src/app/admin/industries/page.tsx': `export default function AdminIndustriesPage() {
  return <div><h1 className="text-2xl font-bold">Industry Management</h1></div>;
}`,
  'src/app/admin/testimonials/page.tsx': `export default function AdminTestimonialsPage() {
  return <div><h1 className="text-2xl font-bold">Testimonials Management</h1></div>;
}`,
  'src/app/admin/content/page.tsx': `export default function AdminContentPage() {
  return <div><h1 className="text-2xl font-bold">Website Content Management</h1></div>;
}`,
  'src/app/admin/users/page.tsx': `export default function AdminUsersPage() {
  return <div><h1 className="text-2xl font-bold">Admin User & Role Management</h1></div>;
}`,
  'src/app/admin/settings/page.tsx': `export default function AdminSettingsPage() {
  return <div><h1 className="text-2xl font-bold">Website Settings</h1></div>;
}`,
  'src/app/admin/login/page.tsx': `export default function AdminLoginPage() {
  return <div className="min-h-screen flex items-center justify-center"><h1>Accounting Lab Admin Login</h1></div>;
}`,
  'src/app/api/enquiries/route.ts': `import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const enquiries = await prisma.enquiry.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(enquiries);
}

export async function POST(req: Request) {
  const data = await req.json();
  const created = await prisma.enquiry.create({ data });
  return NextResponse.json(created, { status: 201 });
}`,
  'src/app/api/consultations/route.ts': `import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const data = await req.json();
  const created = await prisma.consultationRequest.create({ data });
  return NextResponse.json(created, { status: 201 });
}`,
  'src/app/api/services/route.ts': `import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const services = await prisma.service.findMany({ where: { status: 'PUBLISHED' } });
  return NextResponse.json(services);
}`,
  'src/app/api/blog/route.ts': `import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const posts = await prisma.blogPost.findMany({ where: { status: 'PUBLISHED' } });
  return NextResponse.json(posts);
}`,
  'src/components/layout/Navbar.tsx': `'use client';
import Link from 'next/link';
import ThemeSwitcher from '@/components/ui/ThemeSwitcher';

export default function Navbar() {
  return (
    <header className="border-b border-[var(--border-color)] bg-[var(--bg-card)]">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">Accounting Lab</Link>
        <nav className="hidden md:flex gap-6 items-center text-sm font-medium">
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/services">Services</Link>
          <Link href="/industries">Industries</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/consultation" className="px-4 py-2 rounded-lg bg-[var(--color-primary)] text-white">
            Get a Consultation
          </Link>
          <ThemeSwitcher />
        </nav>
      </div>
    </header>
  );
}`,
  'src/components/layout/Footer.tsx': `export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-card)] py-10 mt-12">
      <div className="container mx-auto px-4 text-sm text-[var(--text-muted)] flex justify-between">
        <p>© {new Date().getFullYear()} Accounting Lab (Powered by AccFinz International Pvt Ltd). All rights reserved.</p>
        <p>Your Virtual Finance Department.</p>
      </div>
    </footer>
  );
}`,
  'src/components/ui/ThemeSwitcher.tsx': `'use client';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-2 rounded-lg border border-[var(--border-color)]"
      aria-label="Toggle Theme"
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}`,
  'src/components/admin/AdminSidebar.tsx': `import Link from 'next/link';

export default function AdminSidebar() {
  return (
    <aside className="w-64 border-r border-[var(--border-color)] bg-[var(--bg-card)] p-6 space-y-4">
      <h2 className="font-bold text-lg mb-6">Accounting Lab Admin</h2>
      <nav className="flex flex-col space-y-2 text-sm">
        <Link href="/admin">Dashboard Overview</Link>
        <Link href="/admin/enquiries">Enquiries</Link>
        <Link href="/admin/services">Services</Link>
        <Link href="/admin/blog">Blog Posts</Link>
        <Link href="/admin/industries">Industries</Link>
        <Link href="/admin/testimonials">Testimonials</Link>
        <Link href="/admin/content">Website Content</Link>
        <Link href="/admin/users">User Management</Link>
        <Link href="/admin/settings">Settings</Link>
      </nav>
    </aside>
  );
}`
};

console.log('Generating Accounting Lab Project Structure...\n');

for (const [filePath, content] of Object.entries(structure)) {
  const fullPath = path.join(process.cwd(), filePath);
  const dir = path.dirname(fullPath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Created:', filePath);
}

console.log('\nAccounting Lab project folders and boilerplate files are ready!');
