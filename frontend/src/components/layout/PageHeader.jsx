/**
 * Consistent navy-accented header banner shared across inner application pages.
 */
export default function PageHeader({
  eyebrow,
  title,
  description,
  actions = null,
}) {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-2xl">
          {eyebrow && (
            <span className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-50 to-purple-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200/70">
              {eyebrow}
            </span>
          )}
          <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            {title}
          </h1>
          {description && (
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
      </div>
    </section>
  )
}

