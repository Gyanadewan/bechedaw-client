export default function StatCard({ label, value, description, icon }) {
  return (
    <div className="rounded-[1.25rem] border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="mt-1.5 truncate text-3xl font-extrabold tracking-tight text-gray-900">
            {value}
          </p>
          {description && (
            <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
              {description}
            </p>
          )}
        </div>
        {icon && (
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-[#16A34A]"
          >
            {icon}
          </span>
        )}
      </div>
    </div>
  );
}
