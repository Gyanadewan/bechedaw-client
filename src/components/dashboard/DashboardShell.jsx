'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FiArrowLeft,
  FiGrid,
  FiList,
  FiMenu,
  FiMessageSquare,
  FiPlusCircle,
  FiShield,
  FiShoppingBag,
  FiShoppingCart,
  FiStar,
  FiTag,
  FiUser,
  FiUsers,
  FiX,
} from 'react-icons/fi';

const ICONS = {
  overview: FiGrid,
  orders: FiShoppingBag,
  reviews: FiStar,
  profile: FiUser,
  listings: FiList,
  'new-listing': FiPlusCircle,
  users: FiUsers,
  sellers: FiShield,
  'manage-listings': FiTag,
  'manage-orders': FiShoppingCart,
  'manage-reviews': FiMessageSquare,
};

function getInitials(user) {
  const source = user?.name?.trim() || user?.email?.trim() || '';
  const parts = source.split(/[\s@]+/).filter(Boolean);
  const initials = parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
  return initials || '?';
}

function NavList({ items, pathname, onNavigate }) {
  return (
    <ul className="space-y-1">
      {items.map(({ key, label, href }) => {
        const Icon = ICONS[key] || FiGrid;
        const active =
          pathname === href || pathname?.startsWith(`${href}/`);

        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 ${
                active
                  ? 'bg-emerald-50 text-[#15803D] shadow-[inset_0_0_0_1px_rgba(22,163,74,0.18)]'
                  : 'text-gray-700 hover:bg-emerald-50/70 hover:text-[#16A34A]'
              }`}
            >
              <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function DashboardShell({
  title,
  description,
  user,
  items,
  children,
}) {
  const pathname = usePathname();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <div className="bg-emerald-50/40 font-sans">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {/* Mobile header + toggle */}
        <div className="flex items-center justify-between gap-3 rounded-[1.25rem] border border-gray-100 bg-white px-4 py-3 shadow-sm lg:hidden">
          <div className="min-w-0">
            <h1 className="truncate text-lg font-extrabold tracking-tight text-gray-900">
              {title}
            </h1>
            {description && (
              <p className="truncate text-sm text-gray-500">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setIsMobileNavOpen((open) => !open)}
            aria-expanded={isMobileNavOpen}
            aria-controls="dashboard-mobile-nav"
            aria-label={isMobileNavOpen ? 'Close dashboard menu' : 'Open dashboard menu'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-gray-700 transition-colors duration-200 hover:bg-emerald-50 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
          >
            {isMobileNavOpen ? (
              <FiX aria-hidden="true" className="h-5 w-5" />
            ) : (
              <FiMenu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>

        {isMobileNavOpen && (
          <nav
            id="dashboard-mobile-nav"
            aria-label="Dashboard"
            className="mt-3 rounded-[1.25rem] border border-gray-100 bg-white p-3 shadow-sm lg:hidden"
          >
            <NavList
              items={items}
              pathname={pathname}
              onNavigate={() => setIsMobileNavOpen(false)}
            />
          </nav>
        )}

        <div className="mt-4 items-start gap-6 lg:mt-0 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
          {/* Sidebar (desktop) */}
          <aside className="sticky top-24 hidden rounded-[1.25rem] border border-gray-100 bg-white p-4 shadow-sm lg:block">
            <div className="flex items-center gap-3 border-b border-gray-100 px-2 pb-4">
              {user?.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.image}
                  alt=""
                  className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-emerald-100"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-sm font-bold text-white shadow-sm shadow-emerald-600/25"
                >
                  {getInitials(user)}
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-900">
                  {user?.name || 'BecheDaw user'}
                </p>
                <p className="truncate text-xs text-gray-500">{user?.email}</p>
                <span className="mt-1 inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-[#15803D]">
                  {user?.roleLabel}
                </span>
              </div>
            </div>

            <nav aria-label="Dashboard" className="pt-3">
              <NavList items={items} pathname={pathname} />
            </nav>

            <div className="mt-4 border-t border-gray-100 pt-3">
              <Link
                href="/"
                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-gray-600 transition-colors duration-200 hover:bg-emerald-50/70 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                <FiArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
                Back to BecheDaw
              </Link>
            </div>
          </aside>

          {/* Page content */}
          <main className="min-w-0">
            <div className="mb-6 hidden lg:block">
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                {title}
              </h1>
              {description && (
                <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-gray-600">
                  {description}
                </p>
              )}
            </div>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
