import {
  AlertTriangle,
  CheckCircle2,
  MapPin,
  MessageSquare,
  RefreshCw,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { useState } from 'react'
import PageHeader from '../components/layout/PageHeader'
import Button from '../components/ui/Button'
import {
  EmptyState,
  ErrorState,
  LoadingState,
  ViewStateToolbar,
} from '../components/ui/StateView'
import StatusBadge from '../components/ui/StatusBadge'
import { SAMPLE_MATCHES } from '../data/mockData'

export default function MatchesPage() {
  const [viewState, setViewState] = useState('loaded')
  const [minConfidence, setMinConfidence] = useState(0)

  const runAiRescan = () => {
    setViewState('loading')
    setTimeout(() => {
      setViewState('loaded')
    }, 900)
  }

  const visibleMatches = SAMPLE_MATCHES.filter(
    (match) => match.confidence >= minConfidence,
  )

  return (
    <div>
      <PageHeader
        eyebrow="Demo Match Comparison • Simulated Scores"
        title="Matches"
        description="Demonstration comparing Lost and Found reports using multiple distinguishing attributes—colour, physical condition, scratches/marks, location, and time—not brand and model alone."
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={RefreshCw}
            loading={viewState === 'loading'}
            onClick={runAiRescan}
          >
            Run Demo Scan
          </Button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-navy-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
          <p>
            <span className="font-bold">DEMO DATA:</span> Confidence scores shown below are
            simulated demonstration values (not real AI predictions). Notice how two Samsung
            Galaxy S24 Ultra phones with different colours, scratches, locations, and times
            are separated cleanly instead of matching on model name alone.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'All Comparisons', value: 0 },
              { label: 'High Confidence (80%+)', value: 80 },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setMinConfidence(option.value)}
                className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  minConfidence === option.value
                    ? 'bg-navy-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <ViewStateToolbar state={viewState} onChange={setViewState} />
        </div>

        {viewState === 'loading' && (
          <LoadingState
            title="Running simulated detective comparison..."
            description="Comparing colour, physical condition, scratches/marks, location, and timestamps across demo reports."
            rows={3}
          />
        )}

        {viewState === 'error' && (
          <ErrorState
            title="Demo match service temporarily unavailable"
            description="We could not retrieve simulated match scores right now. Please retry the scan."
            onRetry={runAiRescan}
            retryLabel="Retry Demo Scan"
          />
        )}

        {viewState === 'empty' && (
          <EmptyState
            icon={Sparkles}
            title="No match comparisons found yet"
            description="As soon as a matching lost or found report arrives nearby, it will appear here with attribute comparisons."
            actionLabel="Report a Lost Item"
            actionTo="/report-lost"
          />
        )}

        {viewState === 'loaded' && (
          <div className="space-y-5">
            {visibleMatches.map((match) => {
              const isRejected = match.status === 'rejected'
              return (
                <article
                  key={match.id}
                  className={`rounded-2xl border bg-white p-6 shadow-xs ${
                    isRejected ? 'border-amber-200' : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${
                          isRejected
                            ? 'bg-amber-600'
                            : 'bg-gradient-to-br from-blue-600 to-purple-600'
                        }`}
                      >
                        <Sparkles className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-bold text-navy-900">
                            {match.id} &bull; {match.verdict}
                          </p>
                          <StatusBadge tone="neutral">DEMO DATA</StatusBadge>
                        </div>
                        <p className="text-xs text-slate-500">
                          Simulated Multi-Attribute Score (Demo Only)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-40">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-slate-500">Simulated</span>
                          <span className={isRejected ? 'text-amber-700' : 'text-purple-700'}>
                            {match.confidence}%
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${
                              isRejected
                                ? 'bg-amber-500'
                                : 'bg-gradient-to-r from-blue-600 to-purple-600'
                            }`}
                            style={{ width: `${match.confidence}%` }}
                          />
                        </div>
                      </div>

                      <Button
                        variant={isRejected ? 'outline' : 'primary'}
                        size="sm"
                        to="/chat"
                        leftIcon={MessageSquare}
                      >
                        {isRejected ? 'Review Notes' : 'Verify in Chat'}
                      </Button>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                      <div className="flex items-center justify-between">
                        <StatusBadge tone="lost">Lost Item (Demo)</StatusBadge>
                        <span className="text-xs text-slate-500">
                          {match.lostItem.reportedAt}
                        </span>
                      </div>
                      <h2 className="mt-2.5 text-base font-bold text-navy-900">
                        {match.lostItem.title}
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        Reported by {match.lostItem.reporter}
                      </p>
                      <ul className="mt-2.5 space-y-1 text-xs text-slate-700">
                        <li>
                          <span className="font-semibold">Colour:</span> {match.lostItem.color}
                        </li>
                        <li>
                          <span className="font-semibold">Condition/Marks:</span>{' '}
                          {match.lostItem.condition}
                        </li>
                        <li className="flex items-center gap-1.5 text-slate-600">
                          <MapPin className="h-3.5 w-3.5 text-blue-600 shrink-0" aria-hidden="true" />
                          {match.lostItem.location}
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-xl border border-blue-200/80 bg-blue-50/30 p-4">
                      <div className="flex items-center justify-between">
                        <StatusBadge tone="found">Found Item (Demo)</StatusBadge>
                        <span className="text-xs text-slate-500">
                          {match.foundItem.reportedAt}
                        </span>
                      </div>
                      <h2 className="mt-2.5 text-base font-bold text-navy-900">
                        {match.foundItem.title}
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        Reported by {match.foundItem.reporter}
                      </p>
                      <ul className="mt-2.5 space-y-1 text-xs text-slate-700">
                        <li>
                          <span className="font-semibold">Colour:</span> {match.foundItem.color}
                        </li>
                        <li>
                          <span className="font-semibold">Condition/Marks:</span>{' '}
                          {match.foundItem.condition}
                        </li>
                        <li className="flex items-center gap-1.5 text-slate-600">
                          <MapPin className="h-3.5 w-3.5 text-purple-600 shrink-0" aria-hidden="true" />
                          {match.foundItem.location}
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Matching Attributes:
                    </span>
                    {match.sharedClues.map((clue) => (
                      <span
                        key={clue}
                        className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-800 ring-1 ring-purple-200/70"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                        {clue}
                      </span>
                    ))}
                  </div>

                  {match.mismatchNotes?.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-amber-800">
                        Differences Preventing Match:
                      </span>
                      {match.mismatchNotes.map((note) => (
                        <span
                          key={note}
                          className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900 ring-1 ring-amber-200"
                        >
                          <XCircle className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                          {note}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
