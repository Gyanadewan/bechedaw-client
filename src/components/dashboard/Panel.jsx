export default function Panel({ title, description, children, className = '' }) {
  return (
    <section
      className={`rounded-[1.25rem] border border-gray-100 bg-white p-6 shadow-sm ${className}`}
    >
      {(title || description) && (
        <div className="mb-5">
          {title && (
            <h2 className="text-lg font-bold tracking-tight text-gray-900">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-1 text-sm leading-relaxed text-gray-500">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
