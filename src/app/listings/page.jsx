import Link from 'next/link';
import { FiAlertCircle, FiEye, FiMapPin, FiSearch, FiTag } from 'react-icons/fi';
import EmptyState from '@/components/dashboard/EmptyState';
import {
  LISTING_CATEGORIES,
  formatDate,
  formatMoney,
  getAllListings,
} from '@/lib/dashboard-data';

export const metadata = {
  title: 'Browse Listings | BecheDaw',
  description: 'Browse pre-owned products for sale on BecheDaw.',
};

export default async function BrowseListingsPage(props) {
  // Next.js 16: `searchParams` is a Promise in Server Components.
  const searchParams = await props.searchParams;
  const query = String(searchParams?.q || '').trim();
  const categoryParam = String(searchParams?.category || '').trim();
  // Unknown categories are ignored (treated as "All") rather than
  // showing a misleading empty result for a hand-typed URL.
  const activeCategory = LISTING_CATEGORIES.includes(categoryParam)
    ? categoryParam
    : '';

  let listings = [];
  let loadError = '';
  try {
    listings = await getAllListings();
  } catch {
    loadError =
      'We could not load listings right now. Please refresh the page or try again shortly.';
  }

  const term = query.toLowerCase();
  const visibleListings = listings.filter((listing) => {
    if (activeCategory && listing.category !== activeCategory) {
      return false;
    }
    if (!term) {
      return true;
    }
    return [listing.title, listing.category, listing.location, listing.description]
      .join(' ')
      .toLowerCase()
      .includes(term);
  });

  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Browse Listings
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
              {visibleListings.length}{' '}
              {visibleListings.length === 1 ? 'listing' : 'listings'}
              {query && (
                <>
                  {' '}
                  matching <span className="font-semibold text-gray-700">“{query}”</span>
                </>
              )}
              {activeCategory && (
                <>
                  {' '}
                  in <span className="font-semibold text-gray-700">{activeCategory}</span>
                </>
              )}
            </p>
          </div>

          <form
            method="get"
            action="/listings"
            className="flex w-full max-w-sm items-center gap-2 rounded-full border border-gray-200 bg-white p-1.5 shadow-sm transition focus-within:border-[#16A34A]/50 focus-within:ring-4 focus-within:ring-[#16A34A]/10"
          >
            <label htmlFor="browse-search" className="sr-only">
              Search listings
            </label>
            <input
              id="browse-search"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Search products…"
              className="min-w-0 flex-1 bg-transparent px-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#16A34A] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
            >
              <FiSearch aria-hidden="true" className="h-4 w-4" />
              Search
            </button>
          </form>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter by category">
          {['', ...LISTING_CATEGORIES].map((category) => {
            const isActive = category === activeCategory;
            const params = new URLSearchParams();
            if (category) {
              params.set('category', category);
            }
            if (query) {
              params.set('q', query);
            }
            const qs = params.toString();
            return (
              <Link
                key={category || 'all'}
                href={qs ? `/listings?${qs}` : '/listings'}
                aria-current={isActive ? 'true' : undefined}
                className={
                  isActive
                    ? 'inline-flex items-center rounded-full bg-[#16A34A] px-4 py-2 text-sm font-semibold whitespace-nowrap text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40'
                    : 'inline-flex items-center rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-gray-700 shadow-sm transition-all duration-200 hover:-translate-y-px hover:border-[#16A34A]/40 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40'
                }
              >
                {category || 'All'}
              </Link>
            );
          })}
        </div>

        <div className="mt-8">
          {loadError ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-700"
            >
              <FiAlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{loadError}</p>
            </div>
          ) : visibleListings.length === 0 ? (
            <EmptyState
              title={
                query || activeCategory ? 'No matching listings' : 'No listings yet'
              }
              description={
                query
                  ? `Nothing for sale matches “${query}” right now. Try a different search — new items are added by sellers every day.`
                  : activeCategory
                    ? `Nothing for sale in ${activeCategory} right now. Check back soon — new items are added by sellers every day.`
                    : 'Sellers have not published any listings yet. Check back soon or be the first to sell.'
              }
            />
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleListings.map((listing) => (
                <li
                  key={listing.id}
                  className="overflow-hidden rounded-[1.25rem] border border-gray-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {listing.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={listing.imageUrl}
                      alt=""
                      className="h-44 w-full object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-44 items-center justify-center bg-gradient-to-br from-[#16A34A] via-emerald-500 to-emerald-400 text-5xl font-bold text-white"
                    >
                      {listing.title.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="font-semibold text-gray-900">{listing.title}</h2>
                      <p className="shrink-0 text-base font-bold text-[#15803D]">
                        {formatMoney(listing.price)}
                      </p>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-500">
                      {listing.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600">
                      {listing.category && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[#15803D]">
                          <FiTag aria-hidden="true" className="h-3 w-3" />
                          {listing.category}
                        </span>
                      )}
                      {listing.condition && (
                        <span className="inline-flex rounded-full bg-gray-50 px-2.5 py-1 ring-1 ring-gray-100">
                          {listing.condition}
                        </span>
                      )}
                      {listing.location && (
                        <span className="inline-flex items-center gap-1">
                          <FiMapPin aria-hidden="true" className="h-3.5 w-3.5 text-gray-400" />
                          {listing.location}
                        </span>
                      )}
                    </div>
                    <p className="mt-4 border-t border-gray-50 pt-3 text-xs text-gray-400">
                      {(listing.sellerName || listing.sellerEmail) && (
                        <>
                          Seller:{' '}
                          <span className="font-medium text-gray-500">
                            {listing.sellerName || listing.sellerEmail}
                          </span>{' '}
                          ·{' '}
                        </>
                      )}
                      Listed {formatDate(listing.createdAt)}
                    </p>
                    <Link
                      href={`/listings/${listing.id}`}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
                    >
                      <FiEye aria-hidden="true" className="h-4 w-4" />
                      View Details
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
