"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiHome,
  FiSearch,
  FiAlertCircle,
} from "react-icons/fi";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-100 px-6 py-20 dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950">
      {/* Animated Background */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-400/20 blur-[100px]"
      />

      <motion.div
        animate={{ x: [0, -35, 0], y: [0, 35, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-teal-400/20 blur-[100px]"
      />

      {/* Decorative Circles */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        className="absolute right-[12%] top-[15%] hidden h-20 w-20 rounded-full border border-emerald-400/30 md:block"
      />

      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[18%] left-[12%] hidden h-12 w-12 rounded-2xl border border-teal-400/40 md:block"
      />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 mx-auto w-full max-w-3xl text-center"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-200 bg-white/70 text-emerald-600 shadow-xl shadow-emerald-500/10 backdrop-blur-xl dark:border-emerald-800 dark:bg-slate-900/70 dark:text-emerald-400"
        >
          <FiAlertCircle size={36} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-400"
        >
          Page Not Found
        </motion.p>

        {/* 404 */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, type: "spring" }}
          className="mt-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-[clamp(110px,25vw,230px)] font-black leading-none tracking-tighter text-transparent"
        >
          404
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-6 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          Oops! You've Lost Your Way.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mx-auto mt-5 max-w-lg text-base leading-8 text-slate-600 dark:text-slate-400"
        >
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to discovering something great on BecheDaw.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-3 rounded-xl bg-emerald-600 px-8 py-4 font-bold text-white shadow-lg shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-700 hover:shadow-xl"
          >
            <FiHome size={19} />
            Back to Home
          </Link>

          <Link
            href="/listings"
            className="group inline-flex items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white/70 px-8 py-4 font-bold text-slate-800 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-white"
          >
            <FiSearch size={19} />
            Explore Listings
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-emerald-600 dark:text-slate-400"
          >
            <FiArrowLeft />
            Return to BecheDaw
          </Link>
        </motion.div>
      </motion.div>
    </main>
  );
}