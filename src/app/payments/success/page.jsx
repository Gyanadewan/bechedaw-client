import Link from 'next/link';
import { headers } from 'next/headers';
import { FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import { auth } from '@/lib/auth';

export const metadata = {
  title: 'Payment Successful | BecheDaw',
  description: 'Your BecheDaw payment was successful.',
};

const LISTING_ID_PATTERN = /^[0-9a-fA-F]{24}$/;

// Server-side only, same fallback chain as `@/lib/dashboard-data`:
// `API_URL` wins when set (deployed backends); `NEXT_PUBLIC_API_URL`
// is the existing local-dev setting.
const API_BASE_URL = (
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:5000'
).replace(/\/+$/, '');

// Stripe redirects here after Checkout (`success_url` in the Express
// payment controller, with `?session_id={CHECKOUT_SESSION_ID}`). The
// redirect alone proves nothing, so this page confirms the session
// with the backend first: the backend re-retrieves it from Stripe,
// checks it belongs to the signed-in buyer and is paid, and only then
// creates the order/payment records in MongoDB (idempotently, so
// re-opening this page after signing in again is safe). Success is
// shown only when that confirmation succeeds.
async function confirmPayment(sessionId) {
  const requestHeaders = await headers();
  // Unauthenticated calls throw (better-auth APIError) rather than
  // returning no token, so treat any token failure as an expired
  // session instead of surfacing the raw auth error.
  let token = null;
  try {
    const tokenResult = await auth.api.getToken({ headers: requestHeaders });
    token = tokenResult?.token || null;
  } catch {
    token = null;
  }
  if (!token) {
    throw new Error(
      'Your session has expired. Please sign in again, then re-open this payment success page (or open My Orders) — if your payment completed, confirming it again will record your order.'
    );
  }
  const response = await fetch(
    `${API_BASE_URL}/api/payments/confirm-checkout-session`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ sessionId }),
      cache: 'no-store',
    }
  );

  let result = null;
  try {
    result = await response.json();
  } catch {
    result = null;
  }

  if (!response.ok) {
    throw new Error(result?.message || 'Payment confirmation failed.');
  }
  return result;
}

export default async function PaymentSuccessPage(props) {
  const searchParams = await props.searchParams;
  const listingId = String(searchParams?.listing_id || '');
  const sessionId = String(searchParams?.session_id || '');

  let confirmationError = '';
  if (!sessionId) {
    confirmationError =
      'We could not find a checkout session for this visit. If you just paid, please check My Orders shortly.';
  } else {
    try {
      await confirmPayment(sessionId);
    } catch (error) {
      console.error('Payment confirmation failed:', error);
      confirmationError =
        error?.message ||
        'We could not confirm your payment yet. Please check My Orders shortly or contact support.';
    }
  }

  const productLink = LISTING_ID_PATTERN.test(listingId) ? (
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
  );

  if (confirmationError) {
    return (
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="mx-auto max-w-xl rounded-[1.25rem] border border-gray-100 bg-white p-8 text-center shadow-sm sm:p-10">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-rose-600">
              <FiAlertCircle aria-hidden="true" className="h-9 w-9" />
            </span>

            <h1 className="mt-5 text-2xl font-bold tracking-tight text-gray-900">
              Order Confirmation Pending
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              {confirmationError}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/dashboard/user/orders"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold whitespace-nowrap text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                View My Orders
              </Link>
              {productLink}
            </div>
          </div>
        </div>
      </section>
    );
  }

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
            Thank you! Your payment was verified and your order has been
            saved. It is ready in My Orders.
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
            {productLink}
          </div>
        </div>
      </div>
    </section>
  );
}
