"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiArrowRight,
  FiCheckCircle,
  FiHeart,
  FiMapPin,
  FiSearch,
  FiShield,
  FiStar,
  FiTag,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";

const popularSearches = ["iPhone", "Laptop", "Sofa", "Bicycle"];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

export default function Hero() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);

  const searchListings = (term) => {
    const value = term.trim();
    router.push(
      value ? `/listings?q=${encodeURIComponent(value)}` : "/listings"
    );
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchListings(query);
  };

  const motionProps = reduceMotion
    ? {}
    : {
        initial: "hidden",
        animate: "visible",
      };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[#fbfefc] text-slate-900 dark:bg-slate-950 dark:text-white"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.12),_transparent_45%),radial-gradient(ellipse_at_bottom_left,_rgba(20,184,166,0.09),_transparent_40%)]" />

      {!reduceMotion && (
        <>
          <motion.div
            animate={{ x: [0, 35, 0], y: [0, -25, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-emerald-300/20 blur-[110px]"
          />

          <motion.div
            animate={{ x: [0, -25, 0], y: [0, 30, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-48 -left-40 -z-10 h-[450px] w-[450px] rounded-full bg-teal-300/20 blur-[110px]"
          />
        </>
      )}

      {/* Subtle grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(#64748b 1px, transparent 1px), linear-gradient(90deg, #64748b 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-32 lg:pt-24">

        {/* LEFT CONTENT */}
        <motion.div
          {...motionProps}
          variants={stagger}
          className="relative z-10"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/80 px-4 py-2 text-xs font-bold tracking-wide text-emerald-700 shadow-sm backdrop-blur-xl dark:border-emerald-800 dark:bg-slate-900/80 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              YOUR COMMUNITY MARKETPLACE
              <FiZap className="text-emerald-500" />
            </span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="mt-8 max-w-2xl text-5xl leading-[1.08] font-black tracking-[-0.055em] sm:text-6xl lg:text-[4.4rem] xl:text-[5rem]"
          >
            Give Things
            <br />
            <span className="relative inline-block bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 bg-clip-text text-transparent">
              A Second Life.
            </span>
            <br />
            Find Great Deals.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400"
          >
            Discover quality pre-loved products, connect with local sellers,
            and turn unused items into something valuable. Buying and selling
            made simple with BecheDaw.
          </motion.p>

          {/* Search */}
          <motion.form
            variants={fadeUp}
            onSubmit={handleSearch}
            role="search"
            className="mt-9 flex max-w-xl flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_15px_50px_-20px_rgba(16,185,129,0.25)] transition-all duration-300 focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-500/10 sm:flex-row sm:items-center sm:rounded-full dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400" />
              <input
                type="search"
                aria-label="Search products"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What are you looking for?"
                className="w-full bg-transparent py-3 pl-12 pr-4 text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl sm:rounded-full"
            >
              <FiSearch />
              Find Products
            </button>
          </motion.form>

          {/* Popular Searches */}
          <motion.div
            variants={fadeUp}
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 text-xs font-semibold text-slate-400">
              Popular:
            </span>

            {popularSearches.map((item) => (
              <button
                key={item}
                onClick={() => searchListings(item)}
                className="rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-emerald-950"
              >
                {item}
              </button>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/listings"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-emerald-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-700 hover:shadow-emerald-600/30"
            >
              Explore Marketplace
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/sell"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-8 py-4 text-sm font-bold text-slate-800 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <FiTag />
              Start Selling
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t border-slate-200/80 pt-7 dark:border-slate-800"
          >
            {[
              { icon: FiShield, text: "Simple marketplace" },
              { icon: FiCheckCircle, text: "Verified seller process" },
              { icon: FiHeart, text: "Community focused" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400"
              >
                <item.icon className="text-emerald-600" size={16} />
                {item.text}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT PRODUCT SHOWCASE */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.92, x: 30 }}
          animate={reduceMotion ? {} : { opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[550px] lg:ml-auto"
        >
          {/* Decorative glow */}
          <div className="absolute inset-5 rounded-[3rem] bg-gradient-to-br from-emerald-300/40 to-teal-300/30 blur-3xl" />

          {/* Main Card */}
          <div className="relative rounded-[2rem] border border-white/80 bg-white/90 p-4 shadow-[0_30px_100px_-30px_rgba(15,23,42,0.22)] backdrop-blur-xl sm:p-6 dark:border-slate-700 dark:bg-slate-900/90">

            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
                  Featured Discovery
                </p>
                <h3 className="mt-1 text-lg font-extrabold">
                  Find your next favorite.
                </h3>
              </div>

              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                Marketplace
              </span>
            </div>

            {/* Product Image */}
            <div className="group relative mt-5 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
              <img
                src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=1000&q=85"
                alt="Premium smartphone available in the marketplace"
                className="h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[360px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/90 px-3 py-2 text-xs font-bold text-emerald-700 shadow-lg backdrop-blur">
                <FiCheckCircle />
                Featured Item
              </span>

              <button
                type="button"
                onClick={() => setIsFavorite((prev) => !prev)}
                aria-pressed={isFavorite}
                aria-label={isFavorite ? "Remove favorite" : "Add favorite"}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-lg backdrop-blur transition hover:scale-110 hover:text-rose-500"
              >
                <FiHeart
                  className={isFavorite ? "fill-rose-500 text-rose-500" : ""}
                  size={19}
                />
              </button>

              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-xs font-semibold text-white/80">
                  DISCOVER MORE VALUE
                </p>
                <p className="mt-1 text-xl font-extrabold">
                  Quality finds, better prices.
                </p>
              </div>
            </div>

            {/* Product Details */}
            <div className="mt-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-extrabold">
                  Discover Great Deals
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                  <FiMapPin className="text-emerald-600" />
                  Explore products near you
                </p>
              </div>

              <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-600 dark:bg-amber-950">
                <FiStar className="fill-amber-400 text-amber-400" />
                Community
              </div>
            </div>

            <Link
              href="/listings"
              className="group mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-emerald-700"
            >
              Browse Available Products
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Floating Notification */}
          {!reduceMotion && (
            <>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-5 top-24 hidden items-center gap-3 rounded-2xl border border-white bg-white/95 p-4 shadow-xl backdrop-blur-xl sm:flex dark:border-slate-700 dark:bg-slate-900/95"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950">
                  <FiTrendingUp size={21} />
                </span>
                <div>
                  <p className="text-xs font-bold">Smart Shopping</p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Discover more for less
                  </p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 bottom-28 hidden items-center gap-3 rounded-2xl border border-white bg-white/95 p-4 shadow-xl backdrop-blur-xl sm:flex dark:border-slate-700 dark:bg-slate-900/95"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 text-teal-600 dark:bg-teal-950">
                  <FiShield size={21} />
                </span>
                <div>
                  <p className="text-xs font-bold">Shop with Confidence</p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Connect with sellers
                  </p>
                </div>
              </motion.div>
            </>
          )}

          {/* Bottom decorative element */}
          <div className="absolute -bottom-5 left-1/2 -z-10 h-20 w-4/5 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}