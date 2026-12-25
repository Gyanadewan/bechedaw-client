import { FiLoader } from 'react-icons/fi';

export default function BrowseListingsLoading() {
  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Browse Listings
        </h1>
        <p
          role="status"
          className="mt-4 flex items-center gap-2 text-sm text-gray-500"
        >
          <FiLoader aria-hidden="true" className="h-4 w-4 animate-spin text-[#16A34A]" />
          Loading listings…
        </p>
        <div aria-hidden="true" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="overflow-hidden rounded-[1.25rem] border border-gray-100 bg-white shadow-sm"
            >
              <div className="h-44 animate-pulse bg-gray-100" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-3/4 animate-pulse rounded bg-gray-100" />
                <div className="h-3 w-full animate-pulse rounded bg-gray-100" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-gray-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
