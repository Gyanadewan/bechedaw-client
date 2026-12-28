
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { authClient } from '@/lib/auth-client';
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiLock,
  FiMapPin,
  FiPackage,
  FiShield,
  FiShoppingBag,
} from 'react-icons/fi';

// Inline fallback (same pattern as `@/lib/dashboard-data`) so a
// missing env var never produces "undefined/..." request URLs.
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const CheckoutPage = () => {
  const { listingId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [error, setError] = useState('');
  const [paymentError, setPaymentError] = useState('');

  // Fetch selected product
  useEffect(() => {
    if (!listingId) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `${API_URL}/api/products/${listingId}`,
          {
            credentials: 'include',
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Product not found');
        }

        const item = result.product || result.data || result;

        if (!item || !item._id) {
          throw new Error('Invalid product information');
        }

        // API-created products are stamped "active"; pre-existing
        // catalogue products use "available". Both mean purchasable
        // (e.g. "sold" does not).
        if (item.status !== 'active' && item.status !== 'available') {
          throw new Error('This product is not available for purchase.');
        }

        setProduct(item);
      } catch (err) {
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [listingId]);

  // Format price
  const formatPrice = (price) =>
    `৳${Number(price).toLocaleString('en-BD')}`;

  // Stripe Checkout
  const handlePayment = async () => {
    try {
      setPaymentLoading(true);
      setPaymentError('');

      // The Express API authenticates buyers with a Better Auth JWT
      // (Bearer). Exchange the session cookie for one via the auth
      // client's `$fetch('/token')` — this better-auth version's
      // `jwtClient` plugin exposes no `getToken()` action (calling it
      // 404s), while `/token` itself works with the session cookie.
      // Only the listing id is sent; price is read from MongoDB.
      const { data: tokenData, error: tokenError } = await authClient.$fetch(
        '/token',
        { credentials: 'include' }
      );
      if (tokenError || !tokenData?.token) {
        throw new Error('Please sign in to complete your purchase.');
      }

      const response = await fetch(
        `${API_URL}/api/payments/create-checkout-session`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${tokenData.token}`,
          },
          credentials: 'include',
          body: JSON.stringify({ listingId }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to start payment');
      }

      if (!result.url) {
        throw new Error('Stripe checkout URL not found');
      }

      window.location.href = result.url;
    } catch (err) {
      setPaymentError(err.message || 'Payment initialization failed');
      setPaymentLoading(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="text-sm text-slate-500">
            Loading checkout...
          </p>
        </div>
      </main>
    );
  }

  // Error
  if (error || !product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center dark:bg-slate-950">
        <FiPackage className="mb-4 text-5xl text-slate-400" />

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Product Not Available
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          {error || 'We could not find this product.'}
        </p>

        <Link
          href="/listings"
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Browse Listings
        </Link>
      </main>
    );
  }

  const productImage =
    product.imageUrl || product.image || '';

  const sellerName =
    typeof product.seller === 'object'
      ? product.seller?.name
      : product.sellerName || product.seller;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <Link
            href={`/listings/${listingId}`}
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600 dark:text-slate-400"
          >
            <FiArrowLeft />
            Back to product
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                BecheDaw Marketplace
              </p>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Complete Your Order
              </h1>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Review your order before proceeding to secure payment.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <FiShield className="text-lg" />
              Secure Checkout
            </div>
          </div>
        </motion.div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">

          {/* Product Information */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">

              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-500/10">
                  <FiShoppingBag size={20} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">
                    Order Details
                  </h2>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Your selected product
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-5 sm:flex-row">
                <div className="h-52 overflow-hidden rounded-xl bg-slate-100 sm:h-44 sm:w-48 sm:shrink-0 dark:bg-slate-800">
                  {productImage ? (
                    <img
                      src={productImage}
                      alt={product.title}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <FiPackage className="text-4xl text-slate-400" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="mb-3 flex flex-wrap gap-2">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-500/10">
                        {product.category}
                      </span>

                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600 dark:bg-emerald-500/10">
                        {product.condition}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold">
                      {product.title}
                    </h3>

                    <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <FiMapPin />
                      {product.location}
                    </p>
                  </div>

                  <p className="mt-5 text-2xl font-bold text-blue-600">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </div>
            </div>

            {/* Seller Information */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-purple-50 p-3 text-purple-600 dark:bg-purple-500/10">
                  <FiPackage size={20} />
                </div>

                <h2 className="text-lg font-bold">
                  Seller Information
                </h2>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">
                    {sellerName || 'Seller'}
                  </p>

                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Product Seller
                  </p>
                </div>

                <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:bg-emerald-500/10">
                  <FiCheckCircle />
                  Seller
                </span>
              </div>
            </div>

            {/* Security Notice */}
            <div className="flex gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
              <FiLock className="mt-1 shrink-0 text-xl text-emerald-600" />

              <div>
                <h3 className="font-semibold text-emerald-800 dark:text-emerald-400">
                  Secure Payment
                </h3>

                <p className="mt-1 text-sm leading-6 text-emerald-700 dark:text-emerald-500">
                  Your payment will be processed securely through Stripe.
                  Your card details are not stored on BecheDaw.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Order Summary */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:sticky lg:top-24"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">

              <h2 className="text-xl font-bold">
                Order Summary
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Review your payment details
              </p>

              <div className="my-6 space-y-4">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500 dark:text-slate-400">
                    Product Price
                  </span>

                  <span className="font-semibold">
                    {formatPrice(product.price)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500 dark:text-slate-400">
                    Delivery
                  </span>

                  <span className="font-semibold text-slate-500">
                    Not included
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500 dark:text-slate-400">
                    Payment Method
                  </span>

                  <span className="font-semibold">
                    Stripe
                  </span>
                </div>
              </div>

              <div className="border-t border-dashed border-slate-200 pt-5 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">
                    Total Amount
                  </span>

                  <span className="text-2xl font-bold text-blue-600">
                    {formatPrice(product.price)}
                  </span>
                </div>
              </div>

              {paymentError && (
                <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/30">
                  {paymentError}
                </p>
              )}

              <button
                type="button"
                onClick={handlePayment}
                disabled={paymentLoading}
                className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {paymentLoading
                  ? 'Processing...'
                  : 'Proceed to Payment'}

                {!paymentLoading && <FiArrowRight />}
              </button>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400">
                <FiLock />
                Protected by Stripe Checkout
              </div>

              <div className="mt-6 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-center text-xs leading-6 text-slate-500 dark:text-slate-400">
                  By continuing, you agree to complete your purchase through
                  our secure payment provider.
                </p>
              </div>
            </div>

            <Link
              href={`/listings/${listingId}`}
              className="mt-5 flex items-center justify-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600 dark:text-slate-400"
            >
              <FiArrowLeft />
              Continue browsing
            </Link>
          </motion.aside>
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;
