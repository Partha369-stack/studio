import { AdminSidebar } from '@/components/admin/sidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminSidebar>
      <main className="flex-1 p-4 sm:p-6">{children}</main>
    </AdminSidebar>
  );
}
