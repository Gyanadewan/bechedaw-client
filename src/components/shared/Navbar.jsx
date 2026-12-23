'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiMenu, FiShoppingBag, FiX } from 'react-icons/fi';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Browse Listings', href: '/listings' },
  { label: 'Categories', href: '/categories' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMenuOpen(false);
  }

  const isActive = (href) =>
    href === '/' ? pathname === href : pathname?.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 font-sans backdrop-blur-md transition-shadow duration-300 ${
        isScrolled
          ? 'shadow-[0_4px_24px_-12px_rgba(0,0,0,0.18)]'
          : 'shadow-none'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setIsMenuOpen(false)}
          className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16A34A] text-white shadow-sm shadow-emerald-600/25 transition-transform duration-300 group-hover:scale-105">
            <FiShoppingBag className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-gray-900">
            Beche<span className="text-[#16A34A]">Daw</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex xl:gap-2">
          {navLinks.map(({ label, href }) => {
            const active = isActive(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`group relative whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 xl:px-4 ${
                  active
                    ? 'text-[#16A34A]'
                    : 'text-gray-600 hover:text-[#16A34A]'
                }`}
              >
                {label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-[#16A34A] transition-transform duration-300 xl:inset-x-4 ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 sm:gap-3 lg:flex">
          <Link
            href="/sign-in"
            className="whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="whitespace-nowrap rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] hover:shadow-md hover:shadow-emerald-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-gray-700 transition-colors duration-200 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 lg:hidden"
        >
          {isMenuOpen ? (
            <FiX className="h-6 w-6" aria-hidden="true" />
          ) : (
            <FiMenu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-gray-100 bg-white lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6"
          >
            {navLinks.map(({ label, href }) => {
              const active = isActive(href);

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 ${
                    active
                      ? 'bg-emerald-50 text-[#16A34A]'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-[#16A34A]'
                  }`}
                >
                  {label}
                </Link>
              );
            })}

            <div className="flex flex-col gap-3 border-t border-gray-100 px-1 pt-4 sm:flex-row">
              <Link
                href="/sign-in"
                onClick={() => setIsMenuOpen(false)}
                className="flex-1 rounded-xl border border-gray-200 px-5 py-3 text-center text-sm font-semibold text-gray-700 transition-colors duration-200 hover:border-emerald-200 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                onClick={() => setIsMenuOpen(false)}
                className="flex-1 rounded-xl bg-[#16A34A] px-5 py-3 text-center text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-colors duration-200 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                Sign Up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
