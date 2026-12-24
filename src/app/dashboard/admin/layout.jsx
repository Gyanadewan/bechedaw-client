import { redirect } from 'next/navigation';
import DashboardShell from '@/components/dashboard/DashboardShell';
import {
  getDashboardPath,
  getServerSession,
  normalizeRole,
} from '@/lib/auth';

// Admin dashboard guard: verified on the server for every request.
// Only users whose database role is `admin` may enter; everyone else is
// sent to sign-in or to their own dashboard.
export default async function AdminDashboardLayout({ children }) {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }

  const role = normalizeRole(session.user.role);
  if (role !== 'admin') {
    redirect(
      getDashboardPath(
        session.user.role,
        session.user.sellerStatus,
        session.user.sellerApplicationStatus,
      ),
    );
  }

  return (
    <DashboardShell
      title="Admin Dashboard"
      description="Platform users, seller applications, listings, orders and reviews."
      user={{
        name: session.user.name,
        email: session.user.email,
        image: session.user.image || null,
        roleLabel: 'Admin',
      }}
      items={[
        { key: 'overview', label: 'Overview', href: '/dashboard/admin' },
        { key: 'users', label: 'Manage Users', href: '/dashboard/admin/users' },
        { key: 'sellers', label: 'Manage Sellers', href: '/dashboard/admin/sellers' },
        {
          key: 'manage-listings',
          label: 'Manage Listings',
          href: '/dashboard/admin/listings',
        },
        {
          key: 'manage-orders',
          label: 'Manage Orders',
          href: '/dashboard/admin/orders',
        },
        {
          key: 'manage-reviews',
          label: 'Manage Reviews',
          href: '/dashboard/admin/reviews',
        },
      ]}
    >
      {children}
    </DashboardShell>
  );
}
