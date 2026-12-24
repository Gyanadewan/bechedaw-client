'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  FiChevronDown,
  FiGrid,
  FiLogOut,
  FiMenu,
  FiShoppingBag,
  FiUser,
  FiX,
} from 'react-icons/fi';
import { getDashboardPathForRole, signOut, useSession } from '@/lib/auth-client';

const VALID_ROLES = ['buyer', 'seller', 'admin'];

function normalizeRole(role) {
  return VALID_ROLES.includes(role) ? role : 'buyer';
}

function formatRole(role) {
  const normalized = normalizeRole(role);
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

function getInitials(user) {
  const source = user?.name?.trim() || user?.email?.trim() || '';
  const parts = source.split(/[\s@]+/).filter(Boolean);
  const initials = parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
  return initials || '?';
}

function UserAvatar({ user, className = 'h-9 w-9 text-sm' }) {
  if (user?.image) {
    return (
      // Profile image comes from the signed-in user's account (e.g.
      // social provider); plain <img> avoids next/image domain config.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.image}
        alt=""
        className={`${className} shrink-0 rounded-full object-cover ring-2 ring-emerald-100`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${className} flex shrink-0 items-center justify-center rounded-full bg-[#16A34A] font-bold text-white shadow-sm shadow-emerald-600/25`}
    >
      {getInitials(user)}
    </span>
  );
}

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Browse Listings', href: '/listings' },
  { label: 'Categories', href: '/categories' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user ?? null;
  const role = normalizeRole(user?.role);
  const dashboardPath = getDashboardPathForRole(
    user?.role,
    user?.sellerStatus,
    user?.sellerApplicationStatus,
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the account dropdown on outside click or Escape.
  useEffect(() => {
    if (!isDropdownOpen) {
      return;
    }

    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDropdownOpen]);

  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
  }

  const handleSignOut = async () => {
    if (isSigningOut) {
      return;
    }
    setIsSigningOut(true);
    setIsDropdownOpen(false);
    setIsMenuOpen(false);
    try {
      await signOut();
    } finally {
      router.replace('/');
      router.refresh();
      setIsSigningOut(false);
    }
  };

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
          {isPending ? (
            <div aria-hidden="true" className="flex items-center gap-2">
              <span className="h-10 w-24 animate-pulse rounded-full bg-gray-100" />
              <span className="h-10 w-24 animate-pulse rounded-full bg-gray-100" />
            </div>
          ) : user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsDropdownOpen((open) => !open)}
                aria-haspopup="menu"
                aria-expanded={isDropdownOpen}
                aria-label="Account menu"
                className="flex items-center gap-2 rounded-full py-1.5 pr-3 pl-1.5 transition-colors duration-200 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                <UserAvatar user={user} />
                <span className="max-w-32 truncate text-sm font-semibold text-gray-800">
                  {user.name || user.email}
                </span>
                <FiChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-gray-500 transition-transform duration-200 ${
                    isDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <div
                  role="menu"
                  aria-label="Account"
                  className="absolute top-full right-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.25)]"
                >
                  <div className="border-b border-gray-100 px-4 py-3">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {user.name || 'BecheDaw user'}
                    </p>
                    <p className="truncate text-xs text-gray-500">{user.email}</p>
                    <span className="mt-1.5 inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-[#15803D]">
                      {formatRole(role)}
                    </span>
                  </div>
                  <div className="py-1.5">
                    <Link
                      href="/profile"
                      role="menuitem"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors duration-200 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 focus-visible:ring-inset"
                    >
                      <FiUser aria-hidden="true" className="h-4 w-4 shrink-0" />
                      Profile
                    </Link>
                    <Link
                      href={dashboardPath}
                      role="menuitem"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors duration-200 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 focus-visible:ring-inset"
                    >
                      <FiGrid aria-hidden="true" className="h-4 w-4 shrink-0" />
                      {formatRole(role)} Dashboard
                    </Link>
                  </div>
                  <div className="border-t border-gray-100 py-1.5">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSignOut}
                      disabled={isSigningOut}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium text-gray-700 transition-colors duration-200 hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 focus-visible:ring-inset disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <FiLogOut aria-hidden="true" className="h-4 w-4 shrink-0" />
                      {isSigningOut ? 'Signing out…' : 'Sign Out'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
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
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => {
            setIsMenuOpen((open) => !open);
            setIsDropdownOpen(false);
          }}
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

            {isPending ? null : user ? (
              <div className="border-t border-gray-100 px-1 pt-4">
                <div className="flex items-center gap-3 rounded-xl bg-emerald-50 px-4 py-3">
                  <UserAvatar user={user} className="h-10 w-10 text-sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {user.name || 'BecheDaw user'}
                    </p>
                    <p className="truncate text-xs text-gray-500">{user.email}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-[#15803D] shadow-sm">
                    {formatRole(role)}
                  </span>
                </div>
                <div className="mt-2 space-y-1">
                  <Link
                    href="/profile"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-base font-medium text-gray-700 transition-colors duration-200 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
                  >
                    <FiUser aria-hidden="true" className="h-5 w-5 shrink-0" />
                    Profile
                  </Link>
                  <Link
                    href={dashboardPath}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-base font-medium text-gray-700 transition-colors duration-200 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
                  >
                    <FiGrid aria-hidden="true" className="h-5 w-5 shrink-0" />
                    {formatRole(role)} Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={isSigningOut}
                    className="flex w-full items-center gap-2.5 rounded-xl px-4 py-3 text-left text-base font-medium text-gray-700 transition-colors duration-200 hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <FiLogOut aria-hidden="true" className="h-5 w-5 shrink-0" />
                    {isSigningOut ? 'Signing out…' : 'Sign Out'}
                  </button>
                </div>
              </div>
            ) : (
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
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
