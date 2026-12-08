import {
  ArrowUpRight,
  Clock,
  MapPin,
  Palette,
  Search,
  SearchX,
  Tag,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { SEARCH_CATEGORIES, SEARCH_ITEMS } from '../../data/mockData'
import Button from '../ui/Button'
import { EmptyState } from '../ui/StateView'
import StatusBadge from '../ui/StatusBadge'
import ItemDetailModal from './ItemDetailModal'

const FALLBACK_IMAGE = '/images/fallback-item.svg'

const TYPE_FILTERS = [
  { id: 'all', label: 'All Items' },
  { id: 'lost', label: 'Lost Items' },
  { id: 'found', label: 'Found Items' },
]

/**
 * Checks whether every whitespace-separated search token matches at least one item attribute.
 */
function matchesSearchQuery(item, rawQuery) {
  const normalized = rawQuery.trim().toLowerCase()
  if (!normalized) return true

  const searchableText = [
    item.title,
    item.brand,
    item.model,
    item.category,
    item.color,
    item.condition,
    item.distinguishingMarks,
    item.location,
    item.description,
    ...(item.tags ?? []),
  ]
    .join(' ')
    .toLowerCase()

  return normalized.split(/\s+/).every((term) => searchableText.includes(term))
}

/**
 * Prominent Home-page global search section with multi-field filtering and item details.
 */
export default function GlobalSearchSection() {
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('All Categories')
  const [selectedItem, setSelectedItem] = useState(null)

  const hasActiveFilters =
    query.trim().length > 0 ||
    typeFilter !== 'all' ||
    categoryFilter !== 'All Categories'

  const filteredItems = useMemo(
    () =>
      SEARCH_ITEMS.filter((item) => {
        if (typeFilter !== 'all' && item.type !== typeFilter) return false
        if (categoryFilter !== 'All Categories' && item.category !== categoryFilter) {
          return false
        }
        return matchesSearchQuery(item, query)
      }),
    [query, typeFilter, categoryFilter],
  )

  const clearAll = () => {
    setQuery('')
    setTypeFilter('all')
    setCategoryFilter('All Categories')
  }

  const handleImageError = (event) => {
    if (event.currentTarget.dataset.fallbackApplied) return
    event.currentTarget.dataset.fallbackApplied = 'true'
    event.currentTarget.src = FALLBACK_IMAGE
  }

  return (
    <section
      aria-label="Global lost and found search"
      className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-md shadow-navy-900/5 sm:p-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold tracking-wider text-blue-600 uppercase">
                  Global Detective Search
                </p>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold tracking-wide text-slate-600 uppercase">
                  Demo Data
                </span>
              </div>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
                Search reported lost &amp; found items
              </h2>
            </div>
            <p className="text-xs font-medium text-slate-500">
              Showing <span className="font-bold text-navy-900">{filteredItems.length}</span>{' '}
              of {SEARCH_ITEMS.length} demo reports
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-blue-600"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by item name, brand, model, colour, location, or description..."
                aria-label="Search lost and found items"
                className="h-12 w-full rounded-2xl border border-slate-300 bg-slate-50/70 pr-24 pl-12 text-sm text-navy-900 placeholder:text-slate-400 transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search text"
                  className="absolute top-1/2 right-3 inline-flex -translate-y-1/2 items-center gap-1 rounded-lg bg-slate-200/80 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-300 hover:text-navy-900 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter by report type"
              className="grid grid-cols-3 rounded-2xl border border-slate-200 bg-slate-100 p-1 lg:w-auto lg:shrink-0"
            >
              {TYPE_FILTERS.map((option) => {
                const active = typeFilter === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setTypeFilter(option.id)}
                    className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? 'bg-navy-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter by category"
              className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0"
            >
              {SEARCH_CATEGORIES.map((category) => {
                const active = categoryFilter === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setCategoryFilter(category)}
                    className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-navy-900'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>

            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                leftIcon={X}
                onClick={clearAll}
                className="self-start text-purple-700 hover:bg-purple-50 hover:text-purple-800 sm:self-auto"
              >
                Clear search
              </Button>
            )}
          </div>
        </div>

        <div className="mt-8">
          {filteredItems.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No matching items found"
              description={
                query.trim()
                  ? `No demo reports matched "${query.trim()}" with your current filters. Try a broader keyword or reset filters.`
                  : 'No demo reports matched the selected report type and category filters.'
              }
              actionLabel="Clear Search & Filters"
              onAction={clearAll}
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="flex h-full cursor-pointer flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                      <img
                        src={item.image}
                        alt={`${item.title} — ${item.color}`}
                        loading="lazy"
                        onError={handleImageError}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <StatusBadge tone={item.type}>
                          {item.type === 'lost' ? 'Lost' : 'Found'}
                        </StatusBadge>
                        <span className="rounded-full bg-navy-950/75 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                          DEMO DATA
                        </span>
                      </div>
                      <span className="absolute top-3 right-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-navy-900 shadow-xs backdrop-blur-xs">
                        {item.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-blue-700">
                            {item.brand} &bull; {item.model}
                          </p>
                          <h3 className="mt-1 text-base font-bold text-navy-900 group-hover:text-blue-700">
                            {item.title}
                          </h3>
                        </div>
                        <ArrowUpRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-purple-600"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {item.description}
                      </p>

                      <div className="mt-auto space-y-1.5 pt-4 text-xs text-slate-500">
                        <p className="flex items-center gap-1.5">
                          <Palette className="h-3.5 w-3.5 shrink-0 text-purple-600" aria-hidden="true" />
                          <span>{item.color}</span>
                          <span className="text-slate-300">&bull;</span>
                          <Tag className="h-3.5 w-3.5 shrink-0 text-blue-600" aria-hidden="true" />
                          <span className="truncate">{item.condition}</span>
                        </p>
                        <p className="flex items-center gap-1.5 truncate">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-600" aria-hidden="true" />
                          <span className="truncate">{item.location}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                          <span>{item.dateLabel}</span>
                        </p>
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      <ItemDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  )
}
