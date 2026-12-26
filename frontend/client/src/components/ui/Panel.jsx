export default function Panel({
  children,
  title,
  subtitle,
  action,
  className = "",
}) {
  return (
    <section
      className={`rounded-[28px] border border-[#dedbd0] bg-white p-6 shadow-[0_15px_45px_rgba(23,35,29,0.06)] ${className}`}
    >
      {(title || subtitle || action) && (
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            {title && (
              <h2 className="text-lg font-extrabold tracking-tight">
                {title}
              </h2>
            )}

            {subtitle && (
              <p className="mt-1 text-sm text-[#77746a]">
                {subtitle}
              </p>
            )}
          </div>

          {action}
        </div>
      )}

      {children}
    </section>
  );
}