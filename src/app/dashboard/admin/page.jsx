import Link from 'next/link';
import {
  FiClock,
  FiList,
  FiMessageSquare,
  FiShield,
  FiShoppingBag,
  FiTag,
  FiUser,
  FiUsers,
} from 'react-icons/fi';
import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import StatCard from '@/components/dashboard/StatCard';
import {
  countDocuments,
  countListings,
  formatDate,
  getAllUsers,
  getPendingSellerApplications,
} from '@/lib/dashboard-data';

export const metadata = {
  title: 'Admin Dashboard | BecheDaw',
  description: 'BecheDaw platform overview and statistics.',
};

export default async function AdminOverviewPage() {
  const [
    totalUsers,
    buyers,
    sellers,
    admins,
    pendingApplications,
    totalListings,
    totalOrders,
    totalReviews,
    pendingList,
    recentUsers,
  ] = await Promise.all([
    countDocuments('user'),
    countDocuments('user', { role: 'buyer' }),
    countDocuments('user', { role: 'seller' }),
    countDocuments('user', { role: 'admin' }),
    countDocuments('user', { sellerApplicationStatus: 'pending' }),
    countListings(),
    countDocuments('orders'),
    countDocuments('reviews'),
    getPendingSellerApplications(),
    getAllUsers(),
  ]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total users"
          value={totalUsers}
          description={`${buyers} buyers · ${sellers} sellers · ${admins} admins`}
          icon={<FiUsers className="h-5 w-5" />}
        />
        <StatCard
          label="Pending seller applications"
          value={pendingApplications}
          description="Applications waiting for your review."
          icon={<FiClock className="h-5 w-5" />}
        />
        <StatCard
          label="Total listings"
          value={totalListings}
          description="Listings created by sellers."
          icon={<FiList className="h-5 w-5" />}
        />
        <StatCard
          label="Total orders"
          value={totalOrders}
          description="Orders across the platform."
          icon={<FiShoppingBag className="h-5 w-5" />}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Buyers"
          value={buyers}
          icon={<FiUser className="h-5 w-5" />}
        />
        <StatCard
          label="Sellers"
          value={sellers}
          icon={<FiTag className="h-5 w-5" />}
        />
        <StatCard
          label="Admins"
          value={admins}
          icon={<FiShield className="h-5 w-5" />}
        />
        <StatCard
          label="Total reviews"
          value={totalReviews}
          icon={<FiMessageSquare className="h-5 w-5" />}
        />
      </div>

      <Panel
        title="Pending seller applications"
        description="Buyers who applied to sell. Approve to grant seller access, or reject the application."
      >
        {pendingList.length === 0 ? (
          <EmptyState
            title="No pending applications"
            description="There are no seller applications waiting for review right now."
          />
        ) : (
          <>
            <ul className="divide-y divide-gray-100">
              {pendingList.slice(0, 5).map((applicant) => (
                <li
                  key={applicant.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-gray-900">
                      {applicant.name || applicant.email}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      {applicant.email} · applied {formatDate(applicant.sellerAppliedAt)}
                    </p>
                  </div>
                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                    Pending
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/dashboard/admin/sellers"
              className="mt-4 inline-flex text-sm font-semibold text-[#15803D] transition-colors hover:text-[#16A34A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
            >
              Review applications →
            </Link>
          </>
        )}
      </Panel>

      <Panel title="Recent users" description="The newest BecheDaw accounts.">
        {recentUsers.length === 0 ? (
          <EmptyState
            title="No users yet"
            description="Users will appear here as soon as someone creates a BecheDaw account."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">User</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Role</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Seller application</th>
                  <th scope="col" className="py-3 font-semibold">Joined</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.slice(0, 5).map((user) => (
                  <tr key={user.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 pr-4">
                      <p className="font-medium text-gray-900">{user.name || '—'}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#15803D] capitalize">
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-gray-600 capitalize">
                      {user.sellerApplicationStatus}
                    </td>
                    <td className="py-3 text-gray-600">{formatDate(user.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}
