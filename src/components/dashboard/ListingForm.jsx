'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiAlertCircle, FiArrowLeft, FiLoader, FiSave } from 'react-icons/fi';

// Keep in sync with LISTING_CATEGORIES / LISTING_CONDITIONS in
// `@/lib/dashboard-data` and the server validation in `actions.js`.
const CATEGORIES = [
  'Electronics',
  'Fashion',
  'Home & Living',
  'Vehicles',
  'Books & Media',
  'Sports & Outdoors',
  'Other',
];
const CONDITIONS = ['Like New', 'Good', 'Fair'];

const inputClassName =
  'w-full rounded-xl border border-gray-200 bg-white py-3 px-4 text-[15px] text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-[#16A34A]/50 focus:ring-4 focus:ring-[#16A34A]/10 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500';

export default function ListingForm({
  initialValues,
  submitLabel,
  action,
}) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await action(new FormData(event.currentTarget));
      router.push('/dashboard/seller/listings');
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof Error && submitError.message
          ? submitError.message
          : 'We could not save this listing. Please try again.',
      );
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {initialValues?.id && (
        <input type="hidden" name="id" value={initialValues.id} />
      )}

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-700"
        >
          <FiAlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="listing-title" className="mb-1.5 block text-sm font-semibold text-gray-900">
            Title
          </label>
          <input
            id="listing-title"
            name="title"
            type="text"
            required
            minLength={3}
            maxLength={120}
            placeholder="e.g. iPhone 13 — 128 GB, battery 89%"
            defaultValue={initialValues?.title || ''}
            disabled={isSubmitting}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="listing-price" className="mb-1.5 block text-sm font-semibold text-gray-900">
            Price (USD)
          </label>
          <input
            id="listing-price"
            name="price"
            type="number"
            required
            min="0.01"
            step="0.01"
            inputMode="decimal"
            placeholder="0.00"
            defaultValue={initialValues?.price || ''}
            disabled={isSubmitting}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="listing-location" className="mb-1.5 block text-sm font-semibold text-gray-900">
            Location{' '}
            <span className="font-normal text-gray-400">(optional)</span>
          </label>
          <input
            id="listing-location"
            name="location"
            type="text"
            maxLength={120}
            placeholder="City or area"
            defaultValue={initialValues?.location || ''}
            disabled={isSubmitting}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="listing-category" className="mb-1.5 block text-sm font-semibold text-gray-900">
            Category
          </label>
          <select
            id="listing-category"
            name="category"
            required
            defaultValue={initialValues?.category || ''}
            disabled={isSubmitting}
            className={inputClassName}
          >
            <option value="" disabled>
              Choose a category
            </option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="listing-condition" className="mb-1.5 block text-sm font-semibold text-gray-900">
            Condition
          </label>
          <select
            id="listing-condition"
            name="condition"
            required
            defaultValue={initialValues?.condition || ''}
            disabled={isSubmitting}
            className={inputClassName}
          >
            <option value="" disabled>
              Choose a condition
            </option>
            {CONDITIONS.map((condition) => (
              <option key={condition} value={condition}>
                {condition}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="listing-image" className="mb-1.5 block text-sm font-semibold text-gray-900">
            Image URL{' '}
            <span className="font-normal text-gray-400">(optional)</span>
          </label>
          <input
            id="listing-image"
            name="imageUrl"
            type="url"
            inputMode="url"
            placeholder="https://…"
            defaultValue={initialValues?.imageUrl || ''}
            disabled={isSubmitting}
            aria-describedby="listing-image-help"
            className={inputClassName}
          />
          <p id="listing-image-help" className="mt-1.5 text-xs text-gray-500">
            BecheDaw does not host uploads yet — link a hosted image, or
            leave this blank.
          </p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="listing-description" className="mb-1.5 block text-sm font-semibold text-gray-900">
            Description
          </label>
          <textarea
            id="listing-description"
            name="description"
            required
            minLength={10}
            maxLength={2000}
            rows={5}
            placeholder="Describe the item, its condition, what's included, and any flaws a buyer should know about."
            defaultValue={initialValues?.description || ''}
            disabled={isSubmitting}
            className={inputClassName}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold whitespace-nowrap text-white shadow-md shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <FiLoader aria-hidden="true" className="h-5 w-5 animate-spin" />
              Saving…
            </>
          ) : (
            <>
              <FiSave aria-hidden="true" className="h-5 w-5" />
              {submitLabel}
            </>
          )}
        </button>
        <Link
          href="/dashboard/seller/listings"
          className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
        >
          <FiArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to listings
        </Link>
      </div>
    </form>
  );
}
