"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiShield,
  FiUsers,
  FiRefreshCw,
  FiHeart,
  FiTarget,
  FiEye,
  FiShoppingBag,
  FiCheckCircle,
} from "react-icons/fi";

const features = [
  {
    icon: FiShield,
    title: "Safe Marketplace",
    description:
      "A trusted environment designed to make buying and selling more secure.",
  },
  {
    icon: FiUsers,
    title: "Community Driven",
    description:
      "Connect with buyers and sellers and build meaningful relationships.",
  },
  {
    icon: FiRefreshCw,
    title: "Easy Transactions",
    description:
      "Enjoy a simple and convenient experience when buying or selling.",
  },
  {
    icon: FiHeart,
    title: "Affordable Choices",
    description:
      "Discover useful products at prices that fit your budget.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create an Account",
    description: "Join BecheDaw and set up your account in a few steps.",
  },
  {
    number: "02",
    title: "Explore Products",
    description: "Browse available listings and find what you need.",
  },
  {
    number: "03",
    title: "Connect & Purchase",
    description: "Connect with sellers and complete your purchase.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950/30" />

        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 15, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-emerald-300/20 blur-3xl"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
            >
              About BecheDaw
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            >
              A Smarter Way to{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                Buy & Sell
              </span>
              .
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300"
            >
              BecheDaw brings buyers and sellers together in one convenient
              marketplace. Discover products, share value, and make buying
              and selling easier.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/listings"
                className="group inline-flex items-center gap-3 rounded-xl bg-emerald-600 px-7 py-4 font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-700 hover:shadow-xl"
              >
                Explore Listings
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="rounded-xl border border-slate-300 px-7 py-4 font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700"
              >
                Contact Us
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 35 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-emerald-400/20 to-teal-400/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 shadow-2xl dark:border-slate-800">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200"
                alt="Online marketplace shopping"
                className="h-[420px] w-full object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-white/90 p-5 shadow-xl backdrop-blur-xl dark:bg-slate-900/90">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-900">
                    <FiShoppingBag size={23} />
                  </span>
                  <div>
                    <h3 className="font-bold">One Marketplace</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Discover. Connect. Trade.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl px-6 py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            Who We Are
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Making Online Trading Simpler
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
            BecheDaw is an online marketplace concept built to make it easier
            for people to discover products and connect with sellers. Our goal
            is to create a convenient and user-friendly buying and selling
            experience.
          </p>
        </div>
      </motion.section>

      {/* Mission & Vision */}
      <section className="bg-slate-50 py-24 dark:bg-slate-900/60">
        <div className="mx-auto grid max-w-7xl gap-7 px-6 md:grid-cols-2">
          {[
            {
              icon: FiTarget,
              title: "Our Mission",
              text: "To make buying and selling accessible, convenient, and straightforward for everyone through a user-friendly marketplace.",
            },
            {
              icon: FiEye,
              title: "Our Vision",
              text: "To build a marketplace where people can discover value, connect with others, and trade with confidence.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: index * 0.15 }}
              whileHover={{ y: -7 }}
              className="group rounded-3xl border border-slate-200 bg-white p-9 shadow-sm transition-shadow duration-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="mb-7 inline-flex rounded-2xl bg-emerald-100 p-4 text-emerald-600 transition-transform duration-300 group-hover:rotate-6 dark:bg-emerald-950">
                <item.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="mb-14 text-center"
        >
          <motion.span
            variants={fadeUp}
            className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600"
          >
            Why BecheDaw
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="mt-4 text-3xl font-extrabold sm:text-4xl"
          >
            A Better Marketplace Experience
          </motion.h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              whileHover={{ y: -9, scale: 1.02 }}
              className="group rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-emerald-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-6 inline-flex rounded-2xl bg-emerald-50 p-4 text-emerald-600 transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-950">
                <feature.icon size={26} />
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mb-16 text-center"
          >
            <motion.span
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-400"
            >
              Simple Process
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="mt-4 text-3xl font-extrabold sm:text-4xl"
            >
              How BecheDaw Works
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-3"
          >
            {steps.map((step) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="relative rounded-3xl border border-slate-700 bg-slate-900 p-8 transition-colors duration-300 hover:border-emerald-500"
              >
                <span className="text-5xl font-black text-emerald-500/30">
                  {step.number}
                </span>
                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">
                  {step.description}
                </p>
                <FiCheckCircle className="absolute right-8 top-8 text-emerald-500" size={23} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden px-6 py-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-600 to-teal-600" />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center text-white"
        >
          <h2 className="text-3xl font-extrabold sm:text-5xl">
            Ready to Discover Something Great?
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-emerald-50">
            Start exploring BecheDaw and experience a simpler way to buy and
            sell products.
          </p>
          <Link
            href="/listings"
            className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-emerald-700 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            Explore Marketplace
            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}