import Link from 'next/link';
import { FiInbox } from 'react-icons/fi';

export default function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
}) {
  return (
    <div className="rounded-[1.25rem] border border-dashed border-gray-200 bg-white px-6 py-12 text-center shadow-sm">
      <span
        aria-hidden="true"
        className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]"
      >
        <FiInbox className="h-7 w-7" />
      </span>
      <h2 className="mt-4 text-lg font-bold text-gray-900">{title}</h2>
      <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-gray-500">
        {description}
      </p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
