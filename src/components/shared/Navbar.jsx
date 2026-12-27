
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
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.image}
        alt=""
        className={`${className} shrink-0 rounded-full object-cover ring-2 ring-white shadow-sm`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${className} flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-700 font-bold text-white shadow-sm`}
    >
      {getInitials(user)}
    </span>
  );
}

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Browse Listings', href: '/listings' },
  { label: 'How It Works', href: '/how-it-works' },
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
    if (!isDropdownOpen) return;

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
    if (isSigningOut) return;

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
      className={`sticky top-0 z-50 w-full border-b border-gray-200/70 bg-white/90 font-sans backdrop-blur-xl transition-all duration-300 ${
        isScrolled
          ? 'shadow-[0_8px_30px_-12px_rgba(15,23,42,0.16)]'
          : 'shadow-[0_2px_12px_-8px_rgba(15,23,42,0.08)]'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Brand */}
        <Link
          href="/"
          onClick={() => setIsMenuOpen(false)}
          className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-white shadow-lg shadow-emerald-600/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-emerald-600/30">
            <FiShoppingBag className="h-[21px] w-[21px]" aria-hidden="true" />
          </span>

          <span className="text-[23px] font-extrabold tracking-[-1.2px] text-gray-900">
            Beche<span className="text-emerald-600">Daw</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {navLinks.map(({ label, href }) => {
            const active = isActive(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`group relative whitespace-nowrap rounded-xl px-3.5 py-2.5 text-[14px] font-semibold transition-all duration-200 xl:px-4 ${
                  active
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-emerald-700'
                }`}
              >
                {label}

                <span
                  aria-hidden="true"
                  className={`absolute bottom-1 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-emerald-600 transition-all duration-300 ${
                    active
                      ? 'w-5'
                      : 'w-0 group-hover:w-5'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {isPending ? (
            <div aria-hidden="true" className="flex items-center gap-3">
              <span className="h-10 w-24 animate-pulse rounded-xl bg-gray-100" />
              <span className="h-10 w-24 animate-pulse rounded-xl bg-gray-100" />
            </div>
          ) : user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsDropdownOpen((open) => !open)}
                aria-haspopup="menu"
                aria-expanded={isDropdownOpen}
                aria-label="Account menu"
                className={`flex items-center gap-2.5 rounded-2xl border px-2 py-1.5 pr-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 ${
                  isDropdownOpen
                    ? 'border-emerald-200 bg-emerald-50'
                    : 'border-gray-200 bg-white hover:border-emerald-200 hover:bg-emerald-50/60'
                }`}
              >
                <UserAvatar user={user} />

                <span className="max-w-32 truncate text-sm font-semibold text-gray-800">
                  {user.name || user.email}
                </span>

                <FiChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-gray-500 transition-transform duration-200 ${
                    isDropdownOpen ? 'rotate-180 text-emerald-600' : ''
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <div
                  role="menu"
                  aria-label="Account"
                  className="absolute top-full right-0 z-50 mt-3 w-[270px] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_20px_60px_-15px_rgba(15,23,42,0.22)]"
                >
                  <div className="bg-gradient-to-br from-emerald-50 to-white px-5 py-4">
                    <div className="flex items-center gap-3">
                      <UserAvatar user={user} className="h-11 w-11 text-sm" />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-gray-900">
                          {user.name || 'BecheDaw user'}
                        </p>
                        <p className="truncate text-xs text-gray-500">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <span className="mt-3 inline-flex rounded-full border border-emerald-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      {formatRole(role)}
                    </span>
                  </div>

                  <div className="p-2">
                    <Link
                      href="/profile"
                      role="menuitem"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                        <FiUser className="h-4 w-4" aria-hidden="true" />
                      </span>
                      Profile
                    </Link>

                    <Link
                      href={dashboardPath}
                      role="menuitem"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                        <FiGrid className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {formatRole(role)} Dashboard
                    </Link>
                  </div>

                  <div className="border-t border-gray-100 p-2">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSignOut}
                      disabled={isSigningOut}
                      className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-semibold text-gray-600 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-500">
                        <FiLogOut className="h-4 w-4" aria-hidden="true" />
                      </span>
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
                className="whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 transition-colors duration-200 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
              >
                Sign In
              </Link>

              <Link
                href="/sign-up"
                className="group flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-emerald-700 hover:to-green-700 hover:shadow-lg hover:shadow-emerald-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
              >
                Get Started
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => {
            setIsMenuOpen((open) => !open);
            setIsDropdownOpen(false);
          }}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 transition-all duration-200 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 lg:hidden"
        >
          {isMenuOpen ? (
            <FiX className="h-5 w-5" aria-hidden="true" />
          ) : (
            <FiMenu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-gray-100 bg-white shadow-xl shadow-gray-900/5 lg:hidden"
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
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 ${
                    active
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-emerald-700'
                  }`}
                >
                  {label}

                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  )}
                </Link>
              );
            })}

            {isPending ? null : user ? (
              <div className="mt-3 border-t border-gray-100 pt-4">
                <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-white px-4 py-3">
                  <UserAvatar user={user} className="h-11 w-11 text-sm" />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-gray-900">
                      {user.name || 'BecheDaw user'}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      {user.email}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 shadow-sm">
                    {formatRole(role)}
                  </span>
                </div>

                <div className="mt-2 space-y-1">
                  <Link
                    href="/profile"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
                  >
                    <FiUser className="h-5 w-5" aria-hidden="true" />
                    Profile
                  </Link>

                  <Link
                    href={dashboardPath}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
                  >
                    <FiGrid className="h-5 w-5" aria-hidden="true" />
                    {formatRole(role)} Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={isSigningOut}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-gray-700 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <FiLogOut className="h-5 w-5" aria-hidden="true" />
                    {isSigningOut ? 'Signing out…' : 'Sign Out'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-3 flex flex-col gap-3 border-t border-gray-100 px-1 pt-4 sm:flex-row">
                <Link
                  href="/sign-in"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex-1 rounded-xl border border-gray-200 px-5 py-3.5 text-center text-sm font-bold text-gray-700 transition-colors duration-200 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
                >
                  Sign In
                </Link>

                <Link
                  href="/sign-up"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex-1 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 px-5 py-3.5 text-center text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition-all duration-200 hover:from-emerald-700 hover:to-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
                >
                  Get Started
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
