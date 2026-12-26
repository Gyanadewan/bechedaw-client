"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiAlertCircle,
  FiArrowRight,
  FiPackage,
  FiRefreshCw,
  FiLayers,
} from "react-icons/fi";
import EmptyState from "@/components/dashboard/EmptyState";
import { fetchPopularCategories } from "@/lib/api";

const POPULAR_CATEGORY_LIMIT = 6;

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

function normalizeCategory(raw) {
  if (!raw || typeof raw !== "object") return null;

  const rawId =
    raw._id ?? raw.id ?? raw.categoryId ?? raw.slug ?? raw.name ?? raw.category;

  const name = String(raw.name ?? raw.category ?? raw.title ?? "").trim();
  const id = String(rawId ?? "").trim();

  if (!id && !name) return null;

  const count = Number(
    raw.productCount ?? raw.count ?? raw.listingsCount ?? raw.totalProducts,
  );

  return {
    id: id || name,
    name: name || id,
    description: String(raw.description ?? raw.desc ?? "").trim(),
    imageUrl: String(raw.imageUrl ?? raw.image ?? raw.image_url ?? "").trim(),
    productCount: Number.isFinite(count) && count > 0 ? count : 0,
  };
}

function CategoryCardSkeleton() {
  return (
    <li
      aria-hidden="true"
      className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
    >
      <div className="aspect-[16/10] animate-pulse bg-gray-100 dark:bg-gray-800" />

      <div className="space-y-4 p-6">
        <div className="h-5 w-2/3 animate-pulse rounded-full bg-gray-100 dark:bg-gray-800" />
        <div className="h-3 w-full animate-pulse rounded-full bg-gray-100 dark:bg-gray-800" />
        <div className="h-3 w-3/4 animate-pulse rounded-full bg-gray-100 dark:bg-gray-800" />
        <div className="flex justify-between border-t border-gray-100 pt-4 dark:border-gray-800">
          <div className="h-4 w-24 animate-pulse rounded-full bg-gray-100 dark:bg-gray-800" />
          <div className="h-9 w-9 animate-pulse rounded-full bg-gray-100 dark:bg-gray-800" />
        </div>
      </div>
    </li>
  );
}

export default function PopularCategories() {
  const reduceMotion = useReducedMotion();

  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadCategories() {
      setIsLoading(true);
      setError("");

      try {
        const results = await fetchPopularCategories(POPULAR_CATEGORY_LIMIT);

        if (cancelled) return;

        setCategories(
          results
            .map(normalizeCategory)
            .filter(Boolean)
            .slice(0, POPULAR_CATEGORY_LIMIT),
        );
      } catch (loadError) {
        if (!cancelled) {
          setCategories([]);
          setError(
            loadError?.message ||
              "We could not load popular categories right now. Please try again shortly.",
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadCategories();

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const motionProps = reduceMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, margin: "-40px" },
      };

  return (
    <section
      aria-labelledby="popular-categories-heading"
      className="relative overflow-hidden bg-[#f8faf9] py-20 sm:py-24 lg:py-28 dark:bg-[#080d17]"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-emerald-200/20 blur-[120px] dark:bg-emerald-500/10" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-teal-200/20 blur-[120px] dark:bg-teal-500/10" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b80a_1px,transparent_1px),linear-gradient(to_bottom,#94a3b80a_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center sm:mb-16"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-emerald-700 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400">
            <FiLayers className="text-sm" />
            DISCOVER MORE
          </div>
          <h2
            id="popular-categories-heading"
            className="whitespace-nowrap text-2xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl dark:text-white"
          >
            Explore Popular{" "}
            <span className="inline bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
              Categories
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base dark:text-gray-400">
            Discover the most popular categories and find products that everyone
            is exploring.
          </p>

          <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
        </motion.div>

        {/* Category content */}
        <div aria-busy={isLoading}>
          {isLoading ? (
            <>
              <span className="sr-only" role="status">
                Loading popular categories…
              </span>

              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: POPULAR_CATEGORY_LIMIT }).map(
                  (_, index) => (
                    <CategoryCardSkeleton key={index} />
                  ),
                )}
              </ul>
            </>
          ) : error ? (
            <div
              role="alert"
              className="mx-auto max-w-xl rounded-3xl border border-rose-100 bg-white p-10 text-center shadow-lg shadow-rose-900/5 dark:border-rose-900/50 dark:bg-gray-900"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500 dark:bg-rose-950">
                <FiAlertCircle className="h-7 w-7" />
              </div>

              <h3 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">
                Couldn’t load categories
              </h3>

              <p className="mt-2 text-sm leading-7 text-gray-500 dark:text-gray-400">
                {error}
              </p>

              <button
                type="button"
                onClick={() => setAttempt((value) => value + 1)}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                <FiRefreshCw className="h-4 w-4" />
                Try again
              </button>
            </div>
          ) : categories.length === 0 ? (
            <EmptyState
              title="No categories yet"
              description="Popular categories will appear here once sellers publish products. Check back soon or browse everything available right now."
              actionLabel="Browse Listings"
              actionHref="/listings"
            />
          ) : (
            <motion.ul
              {...motionProps}
              variants={stagger}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
            >
              {categories.map((category) => (
                <motion.li
                  key={`${category.id}-${category.name}`}
                  variants={fadeUp}
                  className="h-full"
                >
                  <Link
                    href={`/browse-listings?category=${encodeURIComponent(category.id)}`}
                    aria-label={`Explore ${category.name} listings`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_5px_25px_rgba(15,23,42,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-[0_20px_45px_rgba(16,185,129,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-emerald-900"
                  >
                    {/* Image */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-gray-800">
                      {category.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={category.imageUrl}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-400 text-white">
                          <FiPackage className="h-16 w-16 opacity-80" />
                        </div>
                      )}

                      {/* Image overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                      {/* Product count badge */}
                      <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/30 px-3.5 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md">
                        <FiPackage className="text-sm" />
                        {category.productCount.toLocaleString()}{" "}
                        {category.productCount === 1 ? "Product" : "Products"}
                      </div>

                      {/* Explore icon */}
                      <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <FiArrowRight className="h-5 w-5" />
                      </div>
                    </div>

                    {/* Card content */}
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="text-xl font-bold tracking-tight text-gray-900 transition-colors duration-300 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                        {category.name}
                      </h3>

                      <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-gray-500 dark:text-gray-400">
                        {category.description ||
                          `Browse products in ${category.name} from sellers near you.`}
                      </p>

                      <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-5 dark:border-gray-800">
                        <span className="text-sm font-semibold text-gray-500 transition-colors group-hover:text-emerald-700 dark:text-gray-400 dark:group-hover:text-emerald-400">
                          Explore Category
                        </span>

                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-950 dark:text-emerald-400 dark:group-hover:bg-emerald-500 dark:group-hover:text-white">
                          <FiArrowRight className="h-5 w-5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </div>
      </div>
    </section>
  );
}
