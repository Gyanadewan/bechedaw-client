import Link from 'next/link';
import { FaCar } from 'react-icons/fa6';
import {
  FiActivity,
  FiArrowRight,
  FiBookOpen,
  FiHome,
  FiPackage,
  FiShoppingBag,
  FiSmartphone,
} from 'react-icons/fi';
import { LISTING_CATEGORIES, getAllListings } from '@/lib/dashboard-data';

export const metadata = {
  title: 'Categories | BecheDaw',
  description: 'Browse BecheDaw listings by category.',
};

// Short blurbs + fallback icons per category. The category names
// themselves come from `LISTING_CATEGORIES` (the single source of
// truth, mirrored by the form and the backend validation); a
// category without an entry here still renders with a generic blurb.
const CATEGORY_DETAILS = {
  Electronics: {
    description: 'Phones, laptops, gadgets and other pre-loved tech.',
    Icon: FiSmartphone,
  },
  Fashion: {
    description: 'Clothing, shoes and accessories from sellers near you.',
    Icon: FiShoppingBag,
  },
  'Home & Living': {
    description: 'Furniture, decor and essentials for every corner of your home.',
    Icon: FiHome,
  },
  Vehicles: {
    description: 'Cars, bikes and everything that moves.',
    Icon: FaCar,
  },
  'Books & Media': {
    description: 'Books, movies, music and games to explore.',
    Icon: FiBookOpen,
  },
  'Sports & Outdoors': {
    description: 'Gear for fitness, sports and outdoor adventures.',
    Icon: FiActivity,
  },
  Other: {
    description: 'Everything else the community is selling right now.',
    Icon: FiPackage,
  },
};

export default async function CategoriesPage() {
  // Counts (and card images) come from the real listings via the
  // backend API. If it is unreachable the categories still render —
  // just without counts/images.
  let listings = [];
  try {
    listings = await getAllListings();
  } catch {
    listings = [];
  }

  const byCategory = new Map();
  for (const listing of listings) {
    if (!listing.category) {
      continue;
    }
    const entry = byCategory.get(listing.category) ?? { count: 0, imageUrl: '' };
    entry.count += 1;
    if (!entry.imageUrl && listing.imageUrl) {
      entry.imageUrl = listing.imageUrl;
    }
    byCategory.set(listing.category, entry);
  }

  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Categories
        </h1>
        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-gray-500">
          Find pre-loved items by category. Pick one to see everything
          sellers have listed in it.
        </p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LISTING_CATEGORIES.map((category) => {
            const details = CATEGORY_DETAILS[category];
            const Icon = details?.Icon || FiPackage;
            const entry = byCategory.get(category);

            return (
              <li
                key={category}
                className="overflow-hidden rounded-[1.25rem] border border-gray-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <Link
                  href={`/listings?category=${encodeURIComponent(category)}`}
                  aria-label={`Browse ${category} listings`}
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 focus-visible:ring-inset"
                >
                  {entry?.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={entry.imageUrl}
                      alt=""
                      className="h-44 w-full object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-44 items-center justify-center bg-gradient-to-br from-[#16A34A] via-emerald-500 to-emerald-400 text-white"
                    >
                      <Icon className="h-14 w-14" />
                    </div>
                  )}
                  <div className="p-5">
                    <h2 className="text-lg font-bold text-gray-900">{category}</h2>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-500">
                      {details?.description ||
                        'Browse listings in this category.'}
                    </p>
                    <p className="mt-4 flex items-center justify-between border-t border-gray-50 pt-3 text-sm">
                      <span className="text-gray-400">
                        {entry
                          ? `${entry.count} ${entry.count === 1 ? 'listing' : 'listings'}`
                          : 'No listings yet'}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#15803D]">
                        Browse
                        <FiArrowRight aria-hidden="true" className="h-4 w-4" />
                      </span>
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
