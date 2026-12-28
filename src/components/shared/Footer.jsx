
'use client';

import Link from 'next/link';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from 'react-icons/fa6';
import {
  MdEmail,
  MdLocationOn,
  MdArrowOutward,
  MdKeyboardArrowRight,
  MdVerifiedUser,
  MdSupportAgent,
  MdSell,
  MdShoppingBag,
} from 'react-icons/md';
import { useSession } from '@/lib/auth-client';

const Footer = () => {
  const { data: session, isPending } = useSession();

  const user = session?.user;
  const role = user?.role || 'user';

  const dashboardPath = `/dashboard/${role}`;
  const profilePath = `${dashboardPath}/profile`;

  const browseLinks = [
    { name: 'Browse All Listings', href: '/browse-listings' },
    { name: 'All Categories', href: '/categories' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'About BecheDaw', href: '/about' },
  ];

  const buyerLinks = [
    { name: 'Create Account', href: '/sign-up' },
    { name: 'Buyer Dashboard', href: '/dashboard/user' },
    { name: 'My Profile', href: '/dashboard/user/profile' },
    { name: 'Contact Support', href: '/contact' },
  ];

  const sellerLinks = [
    { name: 'Start Selling', href: '/sign-up' },
    { name: 'Seller Dashboard', href: '/dashboard/seller' },
    { name: 'Manage Listings', href: '/dashboard/seller' },
    { name: 'Seller Support', href: '/contact' },
  ];

  const socialLinks = [
    { icon: <FaFacebookF />, href: 'https://facebook.com', label: 'Facebook' },
    { icon: <FaInstagram />, href: 'https://instagram.com', label: 'Instagram' },
    { icon: <FaLinkedinIn />, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <FaXTwitter />, href: 'https://x.com', label: 'X' },
  ];

  const renderLinks = (links) =>
    links.map((link) => (
      <li key={link.name}>
        <Link
          href={link.href}
          className="group inline-flex items-center gap-1.5 text-[13px] text-slate-400 transition-colors duration-200 hover:text-[#25b99a]"
        >
          <MdKeyboardArrowRight className="text-base text-[#25b99a] opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
          <span className="transition-transform group-hover:translate-x-1">
            {link.name}
          </span>
        </Link>
      </li>
    ));

  return (
    <footer className="relative overflow-hidden bg-[#0b1420] text-slate-400">

      {/* Background */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-[#16a085]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-cyan-500/5 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Top CTA */}
        <div className="relative border-b border-white/10 py-12 sm:py-14">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#25b99a]">
                The smarter marketplace
              </span>

              <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                Good deals deserve a
                <span className="text-[#25b99a]"> better place.</span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                Discover great finds, connect with sellers, and give your
                pre-loved items a new home with BecheDaw.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/browse-listings"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#25b99a] hover:bg-white/5"
              >
                <MdShoppingBag className="text-lg" />
                Explore Listings
              </Link>

              <Link
                href={user ? '/dashboard/seller' : '/sign-up'}
                className="inline-flex items-center gap-2 rounded-xl bg-[#16a085] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#12856f]"
              >
                <MdSell className="text-lg" />
                Start Selling
                <MdArrowOutward className="text-lg" />
              </Link>
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <span className="text-3xl font-extrabold tracking-tight text-white">
                Beche<span className="text-[#25b99a]">Daw</span>
                <span className="text-[#25b99a]">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              BecheDaw is a place to buy and sell with confidence.
              Find useful products, discover great deals, and connect
              with people in a simpler way.
            </p>

            {/* Trust Points */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <MdVerifiedUser className="text-lg text-[#25b99a]" />
                A convenient buying and selling experience
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-300">
                <MdSupportAgent className="text-lg text-[#25b99a]" />
                Support when you need assistance
              </div>
            </div>

            {/* Social */}
            <div className="mt-7 flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-[#25b99a] hover:bg-[#16a085] hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Marketplace */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-white">
              Marketplace
            </h3>

            <ul className="space-y-4">
              {renderLinks(browseLinks)}
            </ul>
          </div>

          {/* Account */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-white">
              Your Account
            </h3>

            <ul className="space-y-4">
              {isPending
                ? null
                : user
                  ? renderLinks([
                      { name: 'My Dashboard', href: dashboardPath },
                      { name: 'My Profile', href: profilePath },
                      ...(role === 'seller'
                        ? [{ name: 'Manage Listings', href: '/dashboard/seller' }]
                        : []),
                    ])
                  : renderLinks([
                      { name: 'Create Account', href: '/sign-up' },
                      { name: 'Sign In', href: '/sign-in' },
                    ])}
            </ul>
          </div>

          {/* Help & Support */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-white">
              Help & Support
            </h3>

            <ul className="space-y-4">
              {renderLinks([
                { name: 'Contact Us', href: '/contact' },
                { name: 'Help Center', href: '/contact' },
                { name: 'Privacy Policy', href: '/privacy' },
                { name: 'Terms & Conditions', href: '/terms' },
              ])}
            </ul>

            <div className="mt-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
                Get in touch
              </p>

              <a
                href="mailto:support@bechedaw.com"
                className="flex items-center gap-2 text-sm transition hover:text-[#25b99a]"
              >
                <MdEmail className="text-lg text-[#25b99a]" />
                support@bechedaw.com
              </a>

              <div className="mt-3 flex items-center gap-2 text-sm">
                <MdLocationOn className="text-lg text-[#25b99a]" />
                Bangladesh
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs leading-6 text-slate-500">
              © {new Date().getFullYear()} BecheDaw. All rights reserved.
            </p>

            <p className="text-xs text-slate-500">
              Buy smarter. Sell easier.
            </p>

            <Link
              href="/"
              className="text-xs font-semibold text-slate-400 transition hover:text-[#25b99a]"
            >
              Back to top ↑
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
