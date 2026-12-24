import { redirect } from 'next/navigation';
import DashboardShell from '@/components/dashboard/DashboardShell';
import SellerApplicationCard from '@/components/dashboard/SellerApplicationCard';
import { getDashboardPath, getServerSession } from '@/lib/auth';

export const metadata = {
  title: 'Seller Pending | BecheDaw',
  description: 'Your seller application is pending admin approval.',
};

// Seller Pending Status page: landing page for accounts whose saved
// role is "seller" with a "pending" seller status. The seller layout
// redirects such users here; this page lives outside that layout so
// the redirect cannot loop. Anyone else is sent to the dashboard
// matching their saved role/status.
export default async function SellerPendingPage() {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }
  const user = session.user;

  const expectedPath = getDashboardPath(
    user.role,
    user.sellerStatus,
    user.sellerApplicationStatus,
  );
  if (expectedPath !== '/dashboard/seller-pending') {
    redirect(expectedPath);
  }

  return (
    <DashboardShell
      title="Seller Pending Status"
      description="Your seller application is waiting for admin approval."
      user={{
        name: user.name,
        email: user.email,
        image: user.image || null,
        roleLabel: 'Seller',
      }}
      items={[
        { key: 'overview', label: 'Overview', href: '/dashboard/seller' },
        { key: 'profile', label: 'Seller Profile', href: '/dashboard/seller/profile' },
      ]}
    >
      <div className="space-y-6">
        <SellerApplicationCard
          status={user.sellerApplicationStatus || user.sellerStatus}
        />
      </div>
    </DashboardShell>
  );
}
