import { redirect } from 'next/navigation';
import Link from 'next/link';
import {
  FiCheckCircle,
  FiDollarSign,
  FiList,
  FiPlusCircle,
  FiShoppingBag,
  FiTag,
} from 'react-icons/fi';
import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import StatCard from '@/components/dashboard/StatCard';
import { getServerSession } from '@/lib/auth';
import {
  formatDate,
  formatMoney,
  getListingsBySeller,
  getOrdersBySeller,
} from '@/lib/dashboard-data';

export const metadata = {
  title: 'Seller Dashboard | BecheDaw',
  description: 'Your BecheDaw seller overview and sales statistics.',
};

export default async function SellerOverviewPage() {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }
  const user = session.user;

  const [listings, orders] = await Promise.all([
    getListingsBySeller(user.id),
    getOrdersBySeller(user.id),
  ]);

  const activeListings = listings.filter(
    (listing) => listing.status === 'active',
  ).length;
  const paidRevenue = orders
    .filter(
      (order) => order.paymentStatus?.toLowerCase() === 'paid',
    )
    .reduce((sum, order) => sum + (Number(order.total) || 0), 0);
  const recentListings = listings.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="My listings"
          value={listings.length}
          description="All listings you have created."
          icon={<FiList className="h-5 w-5" />}
        />
        <StatCard
          label="Active listings"
          value={activeListings}
          description="Listings currently live on BecheDaw."
          icon={<FiCheckCircle className="h-5 w-5" />}
        />
        <StatCard
          label="Orders received"
          value={orders.length}
          description="Orders for your listings."
          icon={<FiShoppingBag className="h-5 w-5" />}
        />
        <StatCard
          label="Revenue (paid)"
          value={formatMoney(paidRevenue)}
          description="From orders marked as paid."
          icon={<FiDollarSign className="h-5 w-5" />}
        />
      </div>

      <Panel
        title="Seller application"
        description="Your seller account was approved by a BecheDaw admin, so you can create listings."
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-[#15803D]">
            <FiTag aria-hidden="true" className="h-4 w-4" />
            Approved seller
          </span>
          <Link
            href="/dashboard/seller/listings/new"
            className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
          >
            <FiPlusCircle aria-hidden="true" className="h-4 w-4" />
            Add New Listing
          </Link>
        </div>
      </Panel>

      <Panel
        title="Recent listings"
        description="Your newest listings on BecheDaw."
      >
        {recentListings.length === 0 ? (
          <EmptyState
            title="No listings yet"
            description="Your seller account is approved, but you have not created any listings yet. Add your first item to start selling."
            actionLabel="Add New Listing"
            actionHref="/dashboard/seller/listings/new"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">Title</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Category</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Price</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Status</th>
                  <th scope="col" className="py-3 font-semibold">Created</th>
                </tr>
              </thead>
              <tbody>
                {recentListings.map((listing) => (
                  <tr key={listing.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 pr-4 font-medium text-gray-900">{listing.title}</td>
                    <td className="py-3 pr-4 text-gray-600">{listing.category || '—'}</td>
                    <td className="py-3 pr-4 text-gray-600">{formatMoney(listing.price)}</td>
                    <td className="py-3 pr-4">
                      <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#15803D] capitalize">
                        {listing.status}
                      </span>
                    </td>
                    <td className="py-3 text-gray-600">{formatDate(listing.createdAt)}</td>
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
