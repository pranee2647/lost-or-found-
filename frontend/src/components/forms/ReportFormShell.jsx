import {
  CalendarClock,
  Camera,
  CheckCircle2,
  MapPin,
  Sparkles,
  Tag,
} from 'lucide-react'
import { useState } from 'react'
import PageHeader from '../layout/PageHeader'
import Button from '../ui/Button'
import { ErrorState } from '../ui/StateView'

const CATEGORIES = [
  'Electronics',
  'Wallets & IDs',
  'Keys & Access',
  'Bags & Backpacks',
  'Clothing & Accessories',
  'Books & Documents',
  'Other',
]

/**
 * Shared placeholder report intake form parameterized for either "lost" or "found" workflows.
 */
export default function ReportFormShell({ mode = 'lost' }) {
  const isLost = mode === 'lost'

  const [formData, setFormData] = useState({
    title: '',
    category: 'Electronics',
    location: '',
    dateTime: '',
    description: '',
    verificationClue: '',
  })
  const [submitStatus, setSubmitStatus] = useState('idle') // idle | loading | success | error

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitStatus('loading')

    setTimeout(() => {
      if (!formData.title.trim() || !formData.location.trim()) {
        setSubmitStatus('error')
        return
      }
      setSubmitStatus('success')
    }, 800)
  }

  const resetForm = () => {
    setFormData({
      title: '',
      category: 'Electronics',
      location: '',
      dateTime: '',
      description: '',
      verificationClue: '',
    })
    setSubmitStatus('idle')
  }

  return (
    <div>
      <PageHeader
        eyebrow={isLost ? 'Lost Item Intake' : 'Found Item Intake'}
        title={isLost ? 'Report a Lost Item' : 'Report a Found Item'}
        description={
          isLost
            ? 'Share key details and distinguishing clues so our AI detective can scan incoming found reports immediately.'
            : 'Log an item you discovered. Keep one hidden detail private so the rightful owner can verify ownership.'
        }
        actions={
          <Button variant="outline" size="sm" to={isLost ? '/report-found' : '/report-lost'}>
            {isLost ? 'Switch to Found Form' : 'Switch to Lost Form'}
          </Button>
        }
      />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-8">
          {submitStatus === 'error' && (
            <div className="mb-6">
              <ErrorState
                title="Missing required item details"
                description="Please provide both an item title and a location before submitting your report."
                retryLabel="Dismiss and continue editing"
                onRetry={() => setSubmitStatus('idle')}
              />
            </div>
          )}

          {submitStatus === 'success' ? (
            <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-navy-900">
                {isLost ? 'Lost Report Queued (Preview)' : 'Found Report Logged (Preview)'}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                <span className="font-semibold text-navy-900">{formData.title}</span> at{' '}
                <span className="font-semibold text-navy-900">{formData.location}</span> is
                ready for AI matching once the backend API is connected.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Button variant="primary" to="/matches">
                  View AI Matches
                </Button>
                <Button variant="outline" to="/dashboard">
                  Go to Dashboard
                </Button>
                <Button variant="ghost" onClick={resetForm}>
                  Create Another Report
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor={`${mode}-title`}
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Item Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id={`${mode}-title`}
                    name="title"
                    type="text"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    placeholder={
                      isLost
                        ? 'e.g., Sony WH-1000XM5 Matte Black Headphones'
                        : 'e.g., Silver Keyring with Blue Tile Tag'
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`${mode}-category`}
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Category
                  </label>
                  <div className="relative mt-2">
                    <Tag
                      className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <select
                      id={`${mode}-category`}
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-navy-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                    >
                      {CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${mode}-datetime`}
                    className="block text-sm font-semibold text-navy-900"
                  >
                    {isLost ? 'When was it last seen?' : 'When was it found?'}
                  </label>
                  <div className="relative mt-2">
                    <CalendarClock
                      className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id={`${mode}-datetime`}
                      name="dateTime"
                      type="datetime-local"
                      value={formData.dateTime}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-navy-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor={`${mode}-location`}
                    className="block text-sm font-semibold text-navy-900"
                  >
                    {isLost ? 'Last Seen Location' : 'Found Location'}{' '}
                    <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative mt-2">
                    <MapPin
                      className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id={`${mode}-location`}
                      name="location"
                      type="text"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g., Engineering Library, 2nd Floor Quiet Zone"
                      className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-navy-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor={`${mode}-description`}
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Visual Clues &amp; Description
                  </label>
                  <textarea
                    id={`${mode}-description`}
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Color, brand, scratches, stickers, case details, or anything distinctive..."
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor={`${mode}-clue`}
                    className="block text-sm font-semibold text-navy-900"
                  >
                    {isLost ? 'Secret Ownership Detail (Optional)' : 'Private Verification Clue'}
                  </label>
                  <input
                    id={`${mode}-clue`}
                    name="verificationClue"
                    type="text"
                    value={formData.verificationClue}
                    onChange={handleChange}
                    placeholder={
                      isLost
                        ? 'e.g., Lockscreen wallpaper or custom engraving inside'
                        : 'e.g., Name on card inside or sticker under flap (kept hidden)'
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-purple-600 focus:ring-2 focus:ring-purple-600/20 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <span className="block text-sm font-semibold text-navy-900">
                    Photo Evidence (Placeholder)
                  </span>
                  <div className="mt-2 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Camera className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-navy-900">
                      Drag &amp; drop an image here, or attach later
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Backend media upload &amp; AI vision embeddings will connect here.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-6">
                <Button variant="ghost" type="button" onClick={resetForm}>
                  Clear
                </Button>
                <Button
                  variant="primary"
                  type="submit"
                  loading={submitStatus === 'loading'}
                  leftIcon={Sparkles}
                >
                  {isLost ? 'Submit Lost Report' : 'Submit Found Report'}
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* AI Assistant Side Panel */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-2xl bg-navy-900 p-6 text-white shadow-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-base font-bold">AI Detective Preview</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Once connected to the backend, submitting this form automatically generates:
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0" />
                Semantic &amp; visual attribute tags
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-purple-400 shrink-0" />
                Location-radius &amp; time-window scoring
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                Instant match notifications in Matches &amp; Chat
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-bold text-navy-900">Tips for higher match scores</h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
              <li>&bull; Include exact brand/model names and material finishes.</li>
              <li>&bull; Mention unique marks like scuffs, cases, or keychains.</li>
              <li>&bull; Narrow down the building, floor, or transit stop.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}

