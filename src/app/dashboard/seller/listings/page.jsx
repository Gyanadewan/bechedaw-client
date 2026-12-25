import { redirect } from 'next/navigation';
import Link from 'next/link';
import { FiAlertCircle, FiEdit2, FiPlusCircle } from 'react-icons/fi';
import DeleteListingButton from '@/components/dashboard/DeleteListingButton';
import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import { getServerSession } from '@/lib/auth';
import { formatDate, formatMoney, getListingsBySeller } from '@/lib/dashboard-data';

export const metadata = {
  title: 'My Listings | BecheDaw',
  description: 'Manage your BecheDaw listings.',
};

export default async function SellerListingsPage() {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }

  let listings = [];
  let loadError = '';
  try {
    listings = await getListingsBySeller(session.user.id);
  } catch {
    loadError =
      'We could not load your listings right now. Please refresh the page or try again shortly.';
  }

  return (
    <div className="space-y-6">
      <Panel
        title="My Listings"
        description="Create, edit or delete the items you are selling on BecheDaw."
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500">
            {listings.length} {listings.length === 1 ? 'listing' : 'listings'}
          </p>
          <Link
            href="/dashboard/seller/listings/new"
            className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
          >
            <FiPlusCircle aria-hidden="true" className="h-4 w-4" />
            Add New Listing
          </Link>
        </div>

        {loadError ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-700"
          >
            <FiAlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
            <p>{loadError}</p>
          </div>
        ) : listings.length === 0 ? (
          <EmptyState
            title="No listings yet"
            description="You have not created any listings yet. Add your first item to start selling on BecheDaw."
            actionLabel="Add New Listing"
            actionHref="/dashboard/seller/listings/new"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">Item</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Category</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Condition</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Price</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Status</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Created</th>
                  <th scope="col" className="py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {listings.map((listing) => (
                  <tr key={listing.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        {listing.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={listing.imageUrl}
                            alt=""
                            className="h-10 w-10 shrink-0 rounded-lg object-cover ring-1 ring-gray-100"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-sm font-bold text-[#16A34A]"
                          >
                            {listing.title.charAt(0).toUpperCase()}
                          </span>
                        )}
                        <span className="font-medium text-gray-900">{listing.title}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-gray-600">{listing.category || '—'}</td>
                    <td className="py-3 pr-4 text-gray-600">{listing.condition || '—'}</td>
                    <td className="py-3 pr-4 text-gray-600">{formatMoney(listing.price)}</td>
                    <td className="py-3 pr-4">
                      <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#15803D] capitalize">
                        {listing.status}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-gray-600">{formatDate(listing.createdAt)}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-1">
                        <Link
                          href={`/dashboard/seller/listings/${listing.id}/edit`}
                          aria-label={`Edit listing ${listing.title}`}
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium text-[#15803D] transition-colors duration-200 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
                        >
                          <FiEdit2 aria-hidden="true" className="h-4 w-4" />
                          Edit
                        </Link>
                        <DeleteListingButton
                          listingId={listing.id}
                          listingTitle={listing.title}
                        />
                      </div>
                    </td>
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
