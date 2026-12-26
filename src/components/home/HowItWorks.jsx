
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  FiUserPlus,
  FiSearch,
  FiShield,
  FiPackage,
  FiArrowUpRight,
} from "react-icons/fi";

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Join BecheDaw as a buyer or seller. Create your account and become part of a trusted marketplace community.",
    icon: FiUserPlus,
    label: "GET STARTED",
  },
  {
    number: "02",
    title: "Explore & Discover",
    description:
      "Discover great deals across different categories or list your pre-owned products for interested buyers.",
    icon: FiSearch,
    label: "FIND YOUR DEAL",
  },
  {
    number: "03",
    title: "Make Secure Payment",
    description:
      "Choose your desired product and complete your purchase through our secure online payment process.",
    icon: FiShield,
    label: "SHOP WITH CONFIDENCE",
  },
  {
    number: "04",
    title: "Receive & Review",
    description:
      "Get your product, share your experience, and help build a better marketplace for everyone.",
    icon: FiPackage,
    label: "COMPLETE THE JOURNEY",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HowItWorks() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32 dark:bg-[#080d17]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-100/40 blur-[120px] dark:bg-cyan-500/10" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-indigo-100/40 blur-[120px] dark:bg-indigo-500/10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b80a_1px,transparent_1px),linear-gradient(to_bottom,#94a3b80a_1px,transparent_1px)] bg-[size:48px_48px] opacity-50" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-2xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-bold tracking-[0.18em] text-cyan-700 dark:border-cyan-900 dark:bg-cyan-950/50 dark:text-cyan-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-500" />
            HOW IT WORKS
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
            Buying & Selling
            <span className="mt-2 block bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent dark:from-cyan-400 dark:to-blue-400">
              Made Simple.
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
            From discovering amazing deals to completing your purchase,
            experience a smarter and simpler way to buy and sell.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Desktop connecting line */}
          <div className="absolute left-[12.5%] right-[12.5%] top-[43px] hidden h-px bg-slate-200 lg:block dark:bg-slate-700">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 1.5, delay: 0.2, ease: "easeInOut" }
              }
              style={{ transformOrigin: "left" }}
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500"
            />
          </div>

          <motion.div
            variants={containerVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.article
                  key={step.number}
                  variants={cardVariants}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -9, transition: { duration: 0.25 } }
                  }
                  className="group relative rounded-2xl border border-slate-200/80 bg-white/90 p-7 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-sm transition-all duration-300 hover:border-cyan-300 hover:shadow-[0_20px_50px_rgba(8,145,178,0.12)] dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-cyan-800 dark:hover:shadow-[0_20px_50px_rgba(8,145,178,0.08)]"
                >
                  {/* Number and icon */}
                  <div className="relative z-10 mb-9 flex items-center justify-between">
                    <span className="text-4xl font-black tracking-tighter text-slate-200 transition-colors duration-300 group-hover:text-cyan-500/30 dark:text-slate-700 dark:group-hover:text-cyan-400/30">
                      {step.number}
                    </span>

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-100 bg-cyan-50 text-cyan-700 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-cyan-600 group-hover:text-white dark:border-cyan-900/70 dark:bg-cyan-950/60 dark:text-cyan-300 dark:group-hover:bg-cyan-500 dark:group-hover:text-white">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <p className="mb-3 text-[10px] font-extrabold tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
                      {step.label}
                    </p>

                    <h3 className="mb-4 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {step.title}
                    </h3>

                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {step.description}
                    </p>
                  </div>

                  {/* Bottom accent */}
                  <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
                    <span className="text-xs font-semibold text-slate-400">
                      STEP {step.number}
                    </span>

                    <FiArrowUpRight className="text-lg text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-600 dark:group-hover:text-cyan-400" />
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom message */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            A better marketplace experience starts with one simple step.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
