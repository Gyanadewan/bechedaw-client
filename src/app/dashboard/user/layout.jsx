import { redirect } from 'next/navigation';
import DashboardShell from '@/components/dashboard/DashboardShell';
import {
  getDashboardPath,
  getServerSession,
  normalizeRole,
} from '@/lib/auth';

// Buyer dashboard guard: verified on the server for every request.
// Unauthenticated users go to sign-in; sellers/admins are sent to their
// own dashboards. The client-supplied role is never trusted.
export default async function BuyerDashboardLayout({ children }) {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }

  const role = normalizeRole(session.user.role);
  if (role !== 'buyer') {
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
      title="Buyer Dashboard"
      description="Your BecheDaw account, orders and reviews."
      user={{
        name: session.user.name,
        email: session.user.email,
        image: session.user.image || null,
        roleLabel: 'Buyer',
      }}
      items={[
        { key: 'overview', label: 'Overview', href: '/dashboard/user' },
        { key: 'orders', label: 'My Orders', href: '/dashboard/user/orders' },
        { key: 'reviews', label: 'My Reviews', href: '/dashboard/user/reviews' },
        { key: 'profile', label: 'Profile', href: '/dashboard/user/profile' },
      ]}
    >
      {children}
    </DashboardShell>
  );
}
