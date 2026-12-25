import Link from 'next/link';
import { FiCheckCircle } from 'react-icons/fi';

export const metadata = {
  title: 'Payment Successful | BecheDaw',
  description: 'Your BecheDaw payment was successful.',
};

const LISTING_ID_PATTERN = /^[0-9a-fA-F]{24}$/;

export default async function PaymentSuccessPage(props) {
  const searchParams = await props.searchParams;
  const listingId = String(searchParams?.listing_id || '');
  const sessionId = String(searchParams?.session_id || '');

  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-xl rounded-[1.25rem] border border-gray-100 bg-white p-8 text-center shadow-sm sm:p-10">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]">
            <FiCheckCircle aria-hidden="true" className="h-9 w-9" />
          </span>

          <h1 className="mt-5 text-2xl font-bold tracking-tight text-gray-900">
            Payment Successful
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Thank you! Your payment was confirmed by Stripe. Your order is
            being recorded and will appear under My Orders shortly.
          </p>

          {sessionId && (
            <p className="mt-4 text-xs break-all text-gray-400">
              Checkout session: {sessionId}
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/dashboard/user/orders"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold whitespace-nowrap text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
            >
              View My Orders
            </Link>
            {LISTING_ID_PATTERN.test(listingId) ? (
              <Link
                href={`/listings/${listingId}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-semibold whitespace-nowrap text-gray-700 shadow-sm transition-all duration-200 hover:-translate-y-px hover:border-[#16A34A]/40 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                Back to Product
              </Link>
            ) : (
              <Link
                href="/listings"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-semibold whitespace-nowrap text-gray-700 shadow-sm transition-all duration-200 hover:-translate-y-px hover:border-[#16A34A]/40 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                Continue Browsing
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
