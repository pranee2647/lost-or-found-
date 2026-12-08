import {
  CheckCircle2,
  Clock,
  FilePlus2,
  FolderSearch,
  MapPin,
  Radar,
  Sparkles,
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
import { SAMPLE_REPORTS } from '../data/mockData'

const KPI_CARDS = [
  {
    label: 'Active Reports',
    value: '3',
    hint: '2 lost, 1 found',
    icon: FolderSearch,
    tone: 'text-blue-600 bg-blue-50',
  },
  {
    label: 'Simulated Demo Matches',
    value: '2',
    hint: 'Top simulated score 92%',
    icon: Sparkles,
    tone: 'text-purple-600 bg-purple-50',
  },
  {
    label: 'Recovered Items',
    value: '1',
    hint: 'Returned this week',
    icon: CheckCircle2,
    tone: 'text-emerald-600 bg-emerald-50',
  },
]

const STATUS_TONE = {
  matching: 'lost',
  matched: 'matched',
  recovered: 'recovered',
}

export default function DashboardPage() {
  const [viewState, setViewState] = useState('loaded')
  const [filter, setFilter] = useState('all')

  const filteredReports = SAMPLE_REPORTS.filter((item) =>
    filter === 'all' ? true : item.type === filter,
  )

  return (
    <div>
      <PageHeader
        eyebrow="Detective Command Center • DEMO DATA"
        title="Dashboard"
        description="Monitor sample lost and found reports, simulated scan statuses, and demo recovery progress in one place."
        actions={
          <>
            <Button variant="outline" size="sm" to="/report-found" leftIcon={FilePlus2}>
              Report Found
            </Button>
            <Button variant="primary" size="sm" to="/report-lost" leftIcon={Radar}>
              Report Lost
            </Button>
          </>
        }
      />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        {/* KPI summary */}
        <div className="grid gap-4 sm:grid-cols-3">
          {KPI_CARDS.map(({ label, value, hint, icon: Icon, tone }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-600">{label}</p>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${tone}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-bold text-navy-900">{value}</p>
              <p className="mt-1 text-xs text-slate-500">{hint}</p>
            </div>
          ))}
        </div>

        {/* Filter + State Preview Bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {['all', 'lost', 'found'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold capitalize transition ${
                  filter === tab
                    ? 'bg-navy-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab === 'all' ? 'All Reports' : `${tab} Items`}
              </button>
            ))}
          </div>

          <ViewStateToolbar state={viewState} onChange={setViewState} />
        </div>

        {/* Conditional State Rendering */}
        {viewState === 'loading' && (
          <LoadingState
            title="Syncing your case dashboard..."
            description="Fetching latest report statuses and AI confidence updates."
            rows={3}
          />
        )}

        {viewState === 'error' && (
          <ErrorState
            title="Could not load dashboard reports"
            description="Our placeholder data service simulated a network timeout. Retry to restore the report feed."
            onRetry={() => setViewState('loaded')}
          />
        )}

        {viewState === 'empty' && (
          <EmptyState
            icon={FolderSearch}
            title="No reports in your dashboard yet"
            description="Create a lost or found item report and our AI detective will start searching for matches immediately."
            actionLabel="Report a Lost Item"
            actionTo="/report-lost"
          />
        )}

        {viewState === 'loaded' && (
          <div className="grid gap-4">
            {filteredReports.map((report) => (
              <article
                key={report.id}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-200 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge tone={report.type}>{report.type.toUpperCase()}</StatusBadge>
                    <StatusBadge tone={STATUS_TONE[report.status] ?? 'neutral'}>
                      {report.statusLabel}
                    </StatusBadge>
                    <span className="text-xs font-medium text-slate-400">{report.id}</span>
                  </div>

                  <h2 className="text-base font-bold text-navy-900">{report.title}</h2>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      {report.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {report.dateLabel}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {report.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <Button variant="secondary" size="sm" to="/matches" leftIcon={Sparkles}>
                    {report.matchCount} {report.matchCount === 1 ? 'Match' : 'Matches'}
                  </Button>
                  <Button variant="outline" size="sm" to="/chat">
                    Open Chat
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

