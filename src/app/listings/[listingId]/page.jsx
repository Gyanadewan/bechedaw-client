import { notFound } from "next/navigation";
import Link from "next/link";
import {
  FiAlertCircle,
  FiArrowLeft,
  FiMapPin,
  FiShoppingCart,
  FiTag,
} from "react-icons/fi";
import { getServerSession, normalizeRole } from "@/lib/auth";
import { formatDate, formatMoney, getListingById } from "@/lib/dashboard-data";

export const metadata = {
  title: "Listing Details | BecheDaw",
  description: "View the full details of this BecheDaw listing.",
};

// Product ids are MongoDB ObjectIds (24 hex chars), as issued by the
// backend (`GET /api/products/:id`). Anything else cannot be a listing.
const LISTING_ID_PATTERN = /^[0-9a-fA-F]{24}$/;

export default async function ListingDetailsPage(props) {
  const { listingId } = await props.params;

  if (!LISTING_ID_PATTERN.test(listingId)) {
    notFound();
  }

  let listing = null;
  let loadError = "";
  try {
    listing = await getListingById(listingId);
  } catch {
    loadError =
      "We could not load this listing right now. Please go back to listings and try again shortly.";
  }

  // `getListingById` returns null when the backend says the product
  // does not exist.
  if (!listing && !loadError) {
    notFound();
  }

  const session = await getServerSession();
  const role = session?.user ? normalizeRole(session.user.role) : null;
  // Buyers (and guests, who are sent to sign in) see Buy Now; sellers
  // and admins do not buy from their own marketplace listings.
  const canBuy = !role || role === "buyer";

  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <Link
          href="/listings"
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
        >
          <FiArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to listings
        </Link>

        {loadError ? (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-700"
          >
            <FiAlertCircle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0"
            />
            <p>{loadError}</p>
          </div>
        ) : (
          <div className="mt-6 overflow-hidden rounded-[1.25rem] border border-gray-100 bg-white shadow-sm lg:grid lg:grid-cols-2">
            {listing.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={listing.imageUrl}
                alt=""
                className="h-72 w-full object-cover lg:h-full"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-72 items-center justify-center bg-gradient-to-br from-[#16A34A] via-emerald-500 to-emerald-400 text-7xl font-bold text-white lg:h-full"
              >
                {listing.title.charAt(0).toUpperCase()}
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600">
                {listing.category && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-[#15803D]">
                    <FiTag aria-hidden="true" className="h-3 w-3" />
                    {listing.category}
                  </span>
                )}
                {listing.condition && (
                  <span className="inline-flex rounded-full bg-gray-50 px-2.5 py-1 ring-1 ring-gray-100">
                    {listing.condition}
                  </span>
                )}
                <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-[#15803D] capitalize">
                  {listing.status}
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                {listing.title}
              </h1>
              <p className="mt-2 text-2xl font-bold text-[#15803D]">
                {formatMoney(listing.price)}
              </p>

              <dl className="mt-6 space-y-2.5 text-sm">
                {listing.location && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <FiMapPin
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-gray-400"
                    />
                    <dt className="sr-only">Location</dt>
                    <dd>{listing.location}</dd>
                  </div>
                )}
                {(listing.sellerName || listing.sellerEmail) && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <dt className="font-medium text-gray-500">Seller</dt>
                    <dd>
                      {listing.sellerName || listing.sellerEmail}
                      {listing.sellerName &&
                        listing.sellerEmail &&
                        listing.sellerName !== listing.sellerEmail &&
                        ` (${listing.sellerEmail})`}
                    </dd>
                  </div>
                )}
                <div className="flex items-center gap-2 text-gray-600">
                  <dt className="font-medium text-gray-500">Listed</dt>
                  <dd>{formatDate(listing.createdAt)}</dd>
                </div>
                {listing.updatedAt &&
                  listing.updatedAt !== listing.createdAt && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <dt className="font-medium text-gray-500">
                        Last updated
                      </dt>
                      <dd>{formatDate(listing.updatedAt)}</dd>
                    </div>
                  )}
              </dl>

              <div className="mt-6 border-t border-gray-100 pt-6">
                <h2 className="text-sm font-semibold tracking-wide text-gray-900 uppercase">
                  Description
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed whitespace-pre-line text-gray-600">
                  {listing.description}
                </p>
              </div>

              {canBuy &&
                (role ? (
                  <Link
                    href={`/checkout/${listing.id}`}
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-8 py-3.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
                  >
                    <FiShoppingCart aria-hidden="true" className="h-4 w-4" />
                    Buy Now
                  </Link>
                ) : (
                  <Link
                    href="/sign-in"
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-8 py-3.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
                  >
                    <FiShoppingCart aria-hidden="true" className="h-4 w-4" />
                    Buy Now
                  </Link>
                ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
