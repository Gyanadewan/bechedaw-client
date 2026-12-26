"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiAlertCircle,
  FiArrowRight,
  FiPackage,
  FiRefreshCw,
} from "react-icons/fi";
import EmptyState from "@/components/dashboard/EmptyState";
import { fetchPopularCategories } from "@/lib/api";

const POPULAR_CATEGORY_LIMIT = 6;

// Same fade/stagger entrance used by the Hero section.
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// The API is the source of truth for ids, names, descriptions, images and
// counts — nothing about a category is hardcoded here. Field-name variants
// (`_id`/`id`, `imageUrl`/`image`, `productCount`/`count`, ...) are folded
// into one shape so a renamed backend field cannot silently empty a card.
function normalizeCategory(raw) {
  if (!raw || typeof raw !== "object") {
    return null;
  }

  const rawId =
    raw._id ?? raw.id ?? raw.categoryId ?? raw.slug ?? raw.name ?? raw.category;
  const name = String(raw.name ?? raw.category ?? raw.title ?? "").trim();
  const id = String(rawId ?? "").trim();
  if (!id && !name) {
    return null;
  }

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
      className="overflow-hidden rounded-[1.25rem] border border-gray-100 bg-white shadow-sm"
    >
      <div className="aspect-[16/10] w-full animate-pulse bg-gray-100" />
      <div className="p-5">
        <div className="h-5 w-2/3 animate-pulse rounded-full bg-gray-100" />
        <div className="mt-3 h-4 w-full animate-pulse rounded-full bg-gray-100" />
        <div className="mt-2 h-4 w-1/2 animate-pulse rounded-full bg-gray-100" />
        <div className="mt-5 flex items-center justify-between border-t border-gray-50 pt-3">
          <div className="h-4 w-20 animate-pulse rounded-full bg-gray-100" />
          <div className="h-8 w-8 animate-pulse rounded-full bg-gray-100" />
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
        if (cancelled) {
          return;
        }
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
        if (!cancelled) {
          setIsLoading(false);
        }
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
      className="bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="popular-categories-heading"
            className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
          >
            Explore Popular Categories
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-500 sm:text-base">
            Discover the most popular categories and find products that
            everyone is exploring.
          </p>
        </div>

        <div className="mt-10" aria-busy={isLoading}>
          {isLoading ? (
            <>
              <span className="sr-only" role="status">
                Loading popular categories…
              </span>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: POPULAR_CATEGORY_LIMIT }).map((_, index) => (
                  <CategoryCardSkeleton key={index} />
                ))}
              </ul>
            </>
          ) : error ? (
            <div
              role="alert"
              className="mx-auto max-w-xl rounded-[1.25rem] border border-rose-100 bg-rose-50 px-6 py-8 text-center shadow-sm"
            >
              <span
                aria-hidden="true"
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-rose-500"
              >
                <FiAlertCircle className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-gray-900">
                Couldn’t load popular categories
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-rose-700">
                {error}
              </p>
              <button
                type="button"
                onClick={() => setAttempt((value) => value + 1)}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                <FiRefreshCw aria-hidden="true" className="h-4 w-4" />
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
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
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
                    className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 focus-visible:ring-inset"
                  >
                    {category.imageUrl ? (
                      <span className="block aspect-[16/10] w-full overflow-hidden bg-gray-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={category.imageUrl}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-br from-[#16A34A] via-emerald-500 to-emerald-400 text-white"
                      >
                        <FiPackage className="h-14 w-14" />
                      </span>
                    )}

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-bold text-gray-900">
                        {category.name}
                      </h3>
                      <p className="mb-4 mt-1.5 line-clamp-2 min-h-10 text-sm leading-relaxed text-gray-500">
                        {category.description ||
                          `Browse products in ${category.name} from sellers near you.`}
                      </p>
                      <span className="mt-auto flex items-center justify-between border-t border-gray-50 pt-3 text-sm">
                        <span className="text-gray-400">
                          {category.productCount.toLocaleString()}{" "}
                          {category.productCount === 1 ? "product" : "products"}
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-[#15803D] transition-all duration-300 group-hover:bg-[#16A34A] group-hover:text-white"
                        >
                          <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      </span>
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
