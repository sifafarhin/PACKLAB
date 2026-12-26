export default function PageContainer({
  eyebrow,
  title,
  description,
  children,
}) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {(eyebrow || title || description) && (
        <div className="mb-10 max-w-3xl">
          {eyebrow && (
            <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-[#8FAF62]">
              {eyebrow}
            </p>
          )}

          {title && (
            <h1 className="text-4xl font-black tracking-[-0.04em] md:text-6xl">
              {title}
            </h1>
          )}

          {description && (
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#747168] md:text-lg">
              {description}
            </p>
          )}
        </div>
      )}

      {children}
    </div>
  );
}