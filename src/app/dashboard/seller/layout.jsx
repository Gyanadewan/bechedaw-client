import { redirect } from 'next/navigation';
import DashboardShell from '@/components/dashboard/DashboardShell';
import {
  getDashboardPath,
  getServerSession,
  normalizeRole,
} from '@/lib/auth';

// Seller dashboard guard: only verified sellers (admin-approved) may
// enter. Buyers with a pending application stay in the buyer dashboard,
// where their application status is shown.
export default async function SellerDashboardLayout({ children }) {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }

  const role = normalizeRole(session.user.role);
  if (role !== 'seller') {
    redirect(
      getDashboardPath(
        session.user.role,
        session.user.sellerStatus,
        session.user.sellerApplicationStatus,
      ),
    );
  }

  // Pending sellers (saved role "seller" + pending status) belong on
  // the pending-status page until an admin approves them. That page
  // lives outside this layout, so redirecting here cannot loop.
  const isApprovedSeller =
    session.user.sellerStatus === 'approved' ||
    session.user.sellerApplicationStatus === 'approved';
  const isPendingSeller =
    !isApprovedSeller &&
    (session.user.sellerStatus === 'pending' ||
      session.user.sellerApplicationStatus === 'pending');
  if (isPendingSeller) {
    redirect('/dashboard/seller-pending');
  }

  return (
    <DashboardShell
      title="Seller Dashboard"
      description="Your listings, sales and seller profile."
      user={{
        name: session.user.name,
        email: session.user.email,
        image: session.user.image || null,
        roleLabel: 'Seller',
      }}
      items={[
        { key: 'overview', label: 'Overview', href: '/dashboard/seller' },
        { key: 'listings', label: 'My Listings', href: '/dashboard/seller/listings' },
        {
          key: 'new-listing',
          label: 'Add New Listing',
          href: '/dashboard/seller/listings/new',
        },
        { key: 'orders', label: 'Manage Orders', href: '/dashboard/seller/orders' },
        { key: 'profile', label: 'Seller Profile', href: '/dashboard/seller/profile' },
      ]}
    >
      {children}
    </DashboardShell>
  );
}
