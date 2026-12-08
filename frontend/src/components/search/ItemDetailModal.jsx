import {
  AlertCircle,
  Clock,
  MapPin,
  MessageSquare,
  Palette,
  ShieldCheck,
  Sparkles,
  Tag,
  User,
  Wrench,
  X,
} from 'lucide-react'
import { useEffect } from 'react'
import Button from '../ui/Button'
import StatusBadge from '../ui/StatusBadge'

const FALLBACK_IMAGE = '/images/fallback-item.svg'

/**
 * Accessible responsive modal showing complete item details and distinguishing attributes.
 */
export default function ItemDetailModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [item, onClose])

  if (!item) return null

  const handleImageError = (event) => {
    if (event.currentTarget.dataset.fallbackApplied) return
    event.currentTarget.dataset.fallbackApplied = 'true'
    event.currentTarget.src = FALLBACK_IMAGE
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <button
        type="button"
        aria-label="Close item details"
        onClick={onClose}
        className="fixed inset-0 bg-navy-950/70 backdrop-blur-xs cursor-pointer"
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/95 text-slate-600 shadow-xs transition hover:bg-slate-100 hover:text-navy-900 cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="grid md:grid-cols-12">
          <div className="flex items-center justify-center bg-slate-100 p-5 md:col-span-5 md:border-r md:border-slate-200">
            <img
              src={item.image}
              alt={`${item.title} — ${item.color}`}
              onError={handleImageError}
              className="aspect-[4/3] w-full rounded-2xl border border-slate-200/80 bg-white object-cover shadow-xs"
            />
          </div>

          <div className="p-6 sm:p-7 md:col-span-7">
            <div className="flex flex-wrap items-center gap-2 pr-8">
              <StatusBadge tone={item.type}>
                {item.type === 'lost' ? 'Lost Item' : 'Found Item'}
              </StatusBadge>
              <StatusBadge tone="neutral">DEMO DATA</StatusBadge>
              <span className="text-xs font-medium text-slate-400">{item.id}</span>
            </div>

            <h2
              id="item-detail-title"
              className="mt-3 text-xl font-bold tracking-tight text-navy-900 sm:text-2xl"
            >
              {item.title}
            </h2>

            <p className="mt-1 text-sm font-medium text-blue-700">
              {item.brand} &bull; {item.model}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs">
              <div>
                <dt className="flex items-center gap-1 font-medium text-slate-500">
                  <Tag className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                  Category
                </dt>
                <dd className="mt-1 font-semibold text-navy-900">{item.category}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1 font-medium text-slate-500">
                  <Palette className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                  Colour
                </dt>
                <dd className="mt-1 font-semibold text-navy-900">{item.color}</dd>
              </div>
              {item.condition && (
                <div className="col-span-2">
                  <dt className="flex items-center gap-1 font-medium text-slate-500">
                    <Wrench className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    Physical Condition
                  </dt>
                  <dd className="mt-1 font-semibold text-navy-900">{item.condition}</dd>
                </div>
              )}
              {item.distinguishingMarks && (
                <div className="col-span-2">
                  <dt className="flex items-center gap-1 font-medium text-slate-500">
                    <AlertCircle className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                    Scratches &amp; Distinguishing Marks
                  </dt>
                  <dd className="mt-1 font-semibold text-navy-900">
                    {item.distinguishingMarks}
                  </dd>
                </div>
              )}
              <div className="col-span-2">
                <dt className="flex items-center gap-1 font-medium text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                  Location
                </dt>
                <dd className="mt-1 font-semibold text-navy-900">{item.location}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1 font-medium text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  Date &amp; Time
                </dt>
                <dd className="mt-1 font-semibold text-navy-900">{item.reportedAt}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1 font-medium text-slate-500">
                  <User className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  Posted By
                </dt>
                <dd className="mt-1 font-semibold text-navy-900">{item.reporter}</dd>
              </div>
            </dl>

            <div className="mt-5">
              <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Description &amp; Clues
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {item.description}
              </p>
            </div>

            {item.tags?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-purple-200/80 bg-purple-50/70 p-3.5 text-xs text-purple-900">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" aria-hidden="true" />
              <p>
                <span className="font-semibold">Verification note (Demo):</span>{' '}
                {item.verificationHint}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-100 pt-5">
              <Button variant="ghost" size="sm" onClick={onClose}>
                Close
              </Button>
              <Button variant="outline" size="sm" to="/matches" leftIcon={Sparkles}>
                View Demo Matches
              </Button>
              <Button variant="primary" size="sm" to="/chat" leftIcon={MessageSquare}>
                Verify in Chat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
