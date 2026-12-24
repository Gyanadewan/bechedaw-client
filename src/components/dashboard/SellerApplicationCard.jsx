import { FiClock, FiTag } from 'react-icons/fi';
import { normalizeSellerApplicationStatus } from '@/lib/auth';
import { applyForSellerAction } from '@/app/dashboard/actions';

const STATUS_COPY = {
  none: {
    badge: 'bg-gray-100 text-gray-600',
    label: 'Not applied',
    text: 'Apply to become a seller on BecheDaw. An admin reviews every application — seller access and listings are only enabled after approval.',
  },
  pending: {
    badge: 'bg-amber-50 text-amber-700',
    label: 'Pending review',
    text: 'Your seller application is waiting for review by a BecheDaw admin. You will be able to create listings once it is approved.',
  },
  approved: {
    badge: 'bg-emerald-50 text-[#15803D]',
    label: 'Approved',
    text: 'Your seller account is approved. You can create and manage listings from your seller dashboard.',
  },
  rejected: {
    badge: 'bg-rose-50 text-rose-700',
    label: 'Not approved',
    text: 'Your previous seller application was not approved. You can apply again — every application is reviewed by an admin.',
  },
};

export default function SellerApplicationCard({ status: rawStatus }) {
  const status = normalizeSellerApplicationStatus(rawStatus);
  const copy = STATUS_COPY[status];

  return (
    <section className="rounded-[1.25rem] border border-gray-100 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-[#16A34A]"
          >
            <FiTag className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-gray-900">
              Seller application
            </h2>
            <span
              className={`mt-1 inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${copy.badge}`}
            >
              {copy.label}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-gray-600">
        <FiClock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
        <span>{copy.text}</span>
      </p>

      {(status === 'none' || status === 'rejected') && (
        <form action={applyForSellerAction} className="mt-5">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
          >
            <FiTag aria-hidden="true" className="h-4 w-4" />
            Apply to become a seller
          </button>
        </form>
      )}
    </section>
  );
}
