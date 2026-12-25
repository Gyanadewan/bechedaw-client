import { FiAlertCircle } from 'react-icons/fi';
import DeleteListingButton from '@/components/dashboard/DeleteListingButton';
import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import { formatDate, formatMoney, getAllListings } from '@/lib/dashboard-data';

export const metadata = {
  title: 'Manage Listings | BecheDaw',
  description: 'All marketplace listings on BecheDaw.',
};

export default async function AdminListingsPage() {
  let listings = [];
  let loadError = '';
  try {
    listings = await getAllListings();
  } catch {
    loadError =
      'We could not load listings right now. Please refresh the page or try again shortly.';
  }

  return (
    <div className="space-y-6">
      <Panel
        title="Manage Listings"
        description="Every listing on BecheDaw. Removing a listing is immediate and cannot be undone."
      >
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
            description="Sellers have not created any listings yet. They will appear here as soon as they are published."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">Item</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Seller</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Category</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Price</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Status</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Created</th>
                  <th scope="col" className="py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {listings.map((listing) => (
                  <tr key={listing.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 pr-4 font-medium text-gray-900">{listing.title}</td>
                    <td className="py-3 pr-4 text-gray-600">{listing.sellerEmail || '—'}</td>
                    <td className="py-3 pr-4 text-gray-600">{listing.category || '—'}</td>
                    <td className="py-3 pr-4 text-gray-600">{formatMoney(listing.price)}</td>
                    <td className="py-3 pr-4">
                      <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#15803D] capitalize">
                        {listing.status}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-gray-600">{formatDate(listing.createdAt)}</td>
                    <td className="py-3">
                      <DeleteListingButton
                        listingId={listing.id}
                        listingTitle={listing.title}
                      />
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
