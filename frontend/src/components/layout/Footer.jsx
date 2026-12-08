import { SearchCheck, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TAGLINE } from '../../data/mockData'

const CURRENT_YEAR = new Date().getFullYear()

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Report Lost', to: '/report-lost' },
  { label: 'Report Found', to: '/report-found' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Matches', to: '/matches' },
  { label: 'Chat', to: '/chat' },
]

/**
 * Navy-themed application footer with quick navigation and project tagline.
 */
export default function Footer() {
  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                <SearchCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-base font-bold tracking-tight text-white">
                The Lost &amp; Found Detective
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              {TAGLINE} Intelligent visual &amp; semantic matching built to reunite
              people with their belongings faster and safely.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-700 bg-navy-900 px-3 py-1 text-blue-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                AI Matching Ready
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-700 bg-navy-900 px-3 py-1 text-purple-300">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Verified Handover
              </span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-wider text-white uppercase">
              Platform Routes
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-white uppercase">
              How It Works
            </h2>
            <ol className="mt-4 space-y-2 text-sm text-slate-400">
              <li>1. Submit a lost or found report</li>
              <li>2. AI compares clues &amp; photos</li>
              <li>3. Verify ownership &amp; chat safely</li>
            </ol>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-navy-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} The Lost &amp; Found Detective. Built for
            hackathon rapid prototyping.
          </p>
          <p className="text-slate-400">Frontend Foundation &bull; React + Vite + Tailwind</p>
        </div>
      </div>
    </footer>
  )
}
