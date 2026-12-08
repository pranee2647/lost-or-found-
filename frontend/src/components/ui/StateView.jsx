import { AlertTriangle, Inbox, RefreshCw, Sparkles } from 'lucide-react'
import Button from './Button'

/**
 * Realistic skeleton + spinner loading view for async data sections.
 */
export function LoadingState({
  title = 'Analyzing records...',
  description = 'Our AI detective is scanning descriptions, locations, and visual signatures.',
  rows = 3,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/10 to-purple-600/15 text-blue-600">
          <Sparkles className="h-5 w-5 animate-pulse" aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-semibold text-navy-900">{title}</p>
          <p className="text-xs text-slate-500">{description}</p>
        </div>
      </div>

      <div className="space-y-4">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="flex animate-pulse flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 shrink-0 rounded-xl bg-slate-200" />
              <div className="space-y-2">
                <div className="h-4 w-44 rounded bg-slate-200" />
                <div className="h-3 w-64 max-w-full rounded bg-slate-200/80" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-6 w-20 rounded-full bg-slate-200" />
              <div className="h-8 w-24 rounded-lg bg-slate-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * Clean empty state with optional primary call-to-action.
 */
export function EmptyState({
  icon: Icon = Inbox,
  title = 'Nothing here yet',
  description = 'Once reports or matches appear, you will see them organized right here.',
  actionLabel = null,
  actionTo = null,
  onAction = null,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-50 text-navy-700">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-navy-900">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-slate-500">{description}</p>
      {actionLabel && (actionTo || onAction) && (
        <div className="mt-6">
          <Button variant="primary" size="md" to={actionTo} onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  )
}

/**
 * Recoverable error state with retry action.
 */
export function ErrorState({
  title = 'Unable to load this section',
  description = 'A temporary connection issue prevented us from fetching the latest records. Please try again.',
  onRetry = null,
  retryLabel = 'Try again',
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-rose-50/50 px-6 py-12 text-center"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-navy-900">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-slate-600">{description}</p>
      {onRetry && (
        <div className="mt-5">
          <Button variant="outline" size="sm" leftIcon={RefreshCw} onClick={onRetry}>
            {retryLabel}
          </Button>
        </div>
      )}
    </div>
  )
}

/**
 * Interactive preview switcher bar allowing developers/judges to test Loaded, Loading, Empty, and Error states.
 */
export function ViewStateToolbar({ state, onChange, label = 'Preview state' }) {
  const options = [
    { id: 'loaded', text: 'Loaded' },
    { id: 'loading', text: 'Loading' },
    { id: 'empty', text: 'Empty' },
    { id: 'error', text: 'Error' },
  ]

  return (
    <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
      <span className="px-2.5 text-xs font-medium text-slate-500">{label}:</span>
      {options.map((option) => {
        const active = state === option.id
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              active
                ? 'bg-navy-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-navy-900'
            }`}
          >
            {option.text}
          </button>
        )
      })}
    </div>
  )
}

