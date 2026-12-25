"use client";

import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUpRight,
  FiSend,
  FiMessageCircle,
  FiClock,
  FiCheckCircle,
} from "react-icons/fi";

const contactInfo = [
  {
    icon: FiMail,
    title: "Email Us",
    value: "support@bechedaw.com",
    description: "Send us an email anytime.",
    href: "mailto:support@bechedaw.com",
  },
  {
    icon: FiPhone,
    title: "Call Us",
    value: "+880 1XXXXXXXXX",
    description: "We are happy to hear from you.",
    href: "tel:+8801XXXXXXXXX",
  },
  {
    icon: FiMapPin,
    title: "Our Location",
    value: "Bangladesh",
    description: "Serving buyers and sellers across Bangladesh.",
    href: null,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-950 via-slate-950 to-slate-900" />

        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -25, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-emerald-500/20 blur-[100px]"
        />

        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-48 -left-20 -z-10 h-96 w-96 rounded-full bg-teal-500/20 blur-[100px]"
        />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="mx-auto max-w-7xl px-6 py-24 text-center md:py-32"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300">
              <FiMessageCircle />
              We're Here to Help
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Let's Start a{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              Conversation.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            Have a question, suggestion, or need assistance? We'd love to hear
            from you. Reach out and let's make your BecheDaw experience better.
          </motion.p>
        </motion.div>
      </section>

      {/* Contact Content */}
      <section className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left Information */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
          >
            <motion.span
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600"
            >
              Get In Touch
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl"
            >
              We'd Love to Hear From You.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 leading-8 text-slate-600 dark:text-slate-400"
            >
              Whether you're a buyer looking for support or a seller who wants
              to know more about our platform, our team is ready to help.
            </motion.p>

            <div className="mt-10 space-y-5">
              {contactInfo.map((item) => (
                <motion.a
                  key={item.title}
                  variants={fadeUp}
                  href={item.href || undefined}
                  whileHover={{ x: 7 }}
                  className={`group flex items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 ${
                    !item.href ? "cursor-default" : ""
                  }`}
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-950">
                    <item.icon size={24} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-slate-500 dark:text-slate-400">
                      {item.title}
                    </span>
                    <span className="mt-1 block break-words font-bold">
                      {item.value}
                    </span>
                    <span className="mt-1 block text-sm text-slate-500 dark:text-slate-400">
                      {item.description}
                    </span>
                  </span>

                  {item.href && (
                    <FiArrowUpRight className="shrink-0 text-slate-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-600" />
                  )}
                </motion.a>
              ))}
            </div>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex items-start gap-4 rounded-2xl bg-emerald-50 p-5 dark:bg-emerald-950/40"
            >
              <FiClock className="mt-1 shrink-0 text-emerald-600" size={22} />
              <div>
                <h3 className="font-bold">We're ready to listen</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  Send us a message whenever you need help. We'll get back to
                  you as soon as possible.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-emerald-400/20 to-teal-400/10 blur-2xl" />

            <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-10 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-9">
                <span className="inline-flex rounded-xl bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-950">
                  <FiSend size={23} />
                </span>

                <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
                  Send Us a Message
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                  Fill out the form below and we'll get back to you.
                </p>
              </div>

              <form
                action="#"
                onSubmit={(e) => e.preventDefault()}
                className="space-y-6"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-800 dark:focus:bg-slate-800"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-800 dark:focus:bg-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What is your message about?"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-800 dark:focus:bg-slate-800"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Write your message here..."
                    required
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-800 dark:focus:bg-slate-800"
                  />
                </div>

                <motion.button
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-600 px-6 py-4 font-bold text-white shadow-lg shadow-emerald-600/20 transition-colors duration-300 hover:bg-emerald-700"
                >
                  Send Message
                  <FiArrowUpRight size={19} />
                </motion.button>

                <p className="text-center text-xs leading-6 text-slate-400">
                  <FiCheckCircle className="mr-1 inline text-emerald-500" />
                  Your information will be handled responsibly.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-slate-100 bg-slate-50 px-6 py-16 dark:border-slate-800 dark:bg-slate-900/60">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left"
        >
          <div>
            <h2 className="text-2xl font-extrabold">
              Ready to explore BecheDaw?
            </h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Discover products and connect with sellers today.
            </p>
          </div>

          <a
            href="/listings"
            className="inline-flex items-center gap-3 rounded-xl bg-slate-950 px-7 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-600 dark:bg-emerald-600"
          >
            Browse Listings
            <FiArrowUpRight />
          </a>
        </motion.div>
      </section>
    </main>
  );
}