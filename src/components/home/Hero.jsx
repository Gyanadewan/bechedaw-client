'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiHeart,
  FiMapPin,
  FiSearch,
  FiSmartphone,
  FiStar,
  FiTag,
  FiTrendingUp,
  FiTruck,
} from 'react-icons/fi';

const popularSearches = ['iPhone', 'Sofa', 'Bicycle', 'Laptop'];

const stats = [
  { value: '12k+', label: 'Active listings' },
  { value: '8.5k+', label: 'Trusted sellers' },
  { value: '4.9/5', label: 'Buyer satisfaction' },
];

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  const searchListings = (term) => {
    const value = term.trim();
    router.push(value ? `/listings?q=${encodeURIComponent(value)}` : '/listings');
  };

  const handleSearch = (event) => {
    event.preventDefault();
    searchListings(query);
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-white font-sans"
    >
      <style>{`
        @keyframes hero-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes hero-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-motion { animation: none !important; }
        }
      `}</style>

      {/* Soft emerald background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-6rem] h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-8rem] left-[-6rem] h-80 w-80 rounded-full bg-emerald-50 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pt-12 pb-20 sm:px-6 sm:pt-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pt-20 lg:pb-24">
        {/* Copy */}
        <div className="max-w-2xl">
          <p className="hero-motion inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#16A34A] uppercase [animation:hero-fade-up_.6s_ease-out_both]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#16A34A]" />
            Trusted community marketplace
          </p>

          <h1
            id="hero-heading"
            className="hero-motion mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-gray-900 [animation:hero-fade-up_.6s_ease-out_both] [animation-delay:80ms] sm:text-5xl lg:text-[3.4rem] xl:text-6xl"
          >
            Buy &amp; Sell{' '}
            <span className="relative inline-block whitespace-nowrap text-[#16A34A]">
              <span className="relative z-10">Pre-Loved</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 h-2.5 rounded-sm bg-emerald-100 sm:bottom-1.5"
              />
            </span>{' '}
            Products Easily.
          </h1>

          <p className="hero-motion mt-5 max-w-xl text-base leading-relaxed text-gray-600 [animation:hero-fade-up_.6s_ease-out_both] [animation-delay:160ms] sm:text-lg">
            Discover great deals on quality second-hand items near you — or
            turn your unused products into cash in minutes. Safe, simple and
            made for our community.
          </p>

          {/* Search */}
          <form
            role="search"
            onSubmit={handleSearch}
            className="hero-motion mt-8 max-w-xl rounded-2xl border border-gray-200 bg-white p-2 shadow-[0_8px_30px_-12px_rgba(22,163,74,0.25)] transition focus-within:border-[#16A34A]/50 focus-within:ring-4 focus-within:ring-[#16A34A]/10 [animation:hero-fade-up_.6s_ease-out_both] [animation-delay:240ms] sm:flex sm:items-center sm:rounded-full"
          >
            <div className="relative flex-1">
              <FiSearch
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-gray-400"
              />
              <label htmlFor="hero-search" className="sr-only">
                Search products
              </label>
              <input
                id="hero-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search phones, furniture, vehicles..."
                className="w-full rounded-full bg-transparent py-3 pr-3 pl-11 text-[15px] text-gray-900 outline-none placeholder:text-gray-400"
              />
            </div>
            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold whitespace-nowrap text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] hover:shadow-md hover:shadow-emerald-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 sm:mt-0 sm:w-auto"
            >
              <FiSearch aria-hidden="true" className="h-4 w-4" />
              Search
            </button>
          </form>

          <div className="hero-motion mt-4 flex flex-wrap items-center gap-2 [animation:hero-fade-up_.6s_ease-out_both] [animation-delay:320ms]">
            <span className="text-sm font-medium text-gray-400">Popular:</span>
            {popularSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => searchListings(term)}
                className="rounded-full border border-gray-200 bg-white px-3 py-1 text-[13px] font-medium text-gray-600 transition-colors duration-200 hover:border-emerald-200 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                {term}
              </button>
            ))}
          </div>

          {/* CTAs */}
          <div className="hero-motion mt-8 flex flex-col gap-3 [animation:hero-fade-up_.6s_ease-out_both] [animation-delay:400ms] sm:flex-row sm:items-center">
            <Link
              href="/listings"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-7 py-3.5 text-[15px] font-semibold text-white shadow-md shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] hover:shadow-lg hover:shadow-emerald-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
            >
              Browse Listings
              <FiArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/sell"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-7 py-3.5 text-[15px] font-semibold text-gray-800 shadow-sm transition-all duration-200 hover:-translate-y-px hover:border-[#16A34A]/40 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
            >
              <FiTag aria-hidden="true" className="h-4 w-4" />
              Sell Your Item
            </Link>
          </div>

          {/* Stats */}
          <dl className="hero-motion mt-10 flex flex-wrap gap-x-10 gap-y-5 [animation:hero-fade-up_.6s_ease-out_both] [animation-delay:480ms]">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-xl font-extrabold tracking-tight text-gray-900">
                  {value}
                </dd>
                <dd className="mt-0.5 text-sm text-gray-500">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Marketplace visual */}
        <div className="hero-motion relative mx-auto w-full max-w-lg [animation:hero-fade-up_.7s_ease-out_both] [animation-delay:200ms] lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -top-8 -right-8 h-56 w-56 rounded-full bg-emerald-100/80 blur-3xl"
          />

          <article className="relative rounded-[1.75rem] border border-gray-100 bg-white p-4 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.25)] sm:p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-[#16A34A]">
                  SM
                </span>
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-gray-900">
                    Sarah M.
                    <FiCheckCircle
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#16A34A]"
                    />
                  </p>
                  <p className="text-xs text-gray-500">Verified seller</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsFavorite((favorite) => !favorite)}
                aria-pressed={isFavorite}
                aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 transition hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                <FiHeart
                  aria-hidden="true"
                  className={`h-5 w-5 transition-colors duration-200 ${
                    isFavorite
                      ? 'fill-rose-500 text-rose-500'
                      : 'text-gray-400 hover:text-rose-500'
                  }`}
                />
              </button>
            </div>

            <div className="relative mt-4 flex h-52 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#16A34A] via-emerald-500 to-emerald-400 sm:h-60">
              <div
                aria-hidden="true"
                className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-white/10"
              />
              <FiSmartphone
                aria-hidden="true"
                className="relative h-24 w-24 text-white/95 drop-shadow-lg"
              />
              <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#16A34A] shadow-sm">
                Like new
              </span>
              <span className="absolute right-4 bottom-4 hidden items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur sm:inline-flex">
                <FiTruck aria-hidden="true" className="h-3.5 w-3.5" />
                Free delivery
              </span>
            </div>

            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-base font-semibold text-gray-900 sm:text-lg">
                  iPhone 13 Pro · 256GB
                </p>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
                  <span className="inline-flex items-center gap-1">
                    <FiClock aria-hidden="true" className="h-3.5 w-3.5" />2h ago
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FiMapPin aria-hidden="true" className="h-3.5 w-3.5" />2 km
                    away
                  </span>
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-xl font-extrabold text-[#16A34A]">$420</p>
                <p className="text-sm text-gray-400 line-through">$520</p>
              </div>
            </div>

            <div className="mt-5 flex gap-3 border-t border-gray-100 pt-4">
              <Link
                href="/listings"
                className="flex-1 rounded-full bg-[#16A34A] px-5 py-2.5 text-center text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                View Similar Deals
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:border-emerald-200 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                <FiTag aria-hidden="true" className="h-4 w-4" />
                Electronics
              </Link>
            </div>
          </article>

          {/* Floating cards */}
          <div className="hero-motion absolute top-14 -left-2 z-10 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-3 pr-4 shadow-xl shadow-emerald-900/10 [animation:hero-float_5s_ease-in-out_infinite] sm:-left-8 sm:top-20">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#16A34A]">
              <FiTrendingUp aria-hidden="true" className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-gray-900">
                iPhone 13 sold
              </span>
              <span className="block text-xs text-gray-500">
                Just now · $420
              </span>
            </span>
          </div>

          <div className="hero-motion absolute -right-2 -bottom-6 z-10 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-3 pr-4 shadow-xl shadow-emerald-900/10 [animation:hero-float_6s_ease-in-out_infinite] [animation-delay:1.2s] sm:-right-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50">
              <FiStar
                aria-hidden="true"
                className="h-5 w-5 fill-amber-400 text-amber-400"
              />
            </span>
            <span>
              <span className="block text-sm font-semibold text-gray-900">
                4.9 buyer rating
              </span>
              <span className="block text-xs text-gray-500">
                2,300+ reviews
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
