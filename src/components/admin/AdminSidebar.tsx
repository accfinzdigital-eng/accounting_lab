import Link from 'next/link';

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
}
