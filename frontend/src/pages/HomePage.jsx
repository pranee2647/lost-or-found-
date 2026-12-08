import {
  ArrowRight,
  CheckCircle2,
  FilePlus2,
  LayoutDashboard,
  MapPin,
  MessageSquare,
  Radar,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import GlobalSearchSection from '../components/search/GlobalSearchSection'
import Button from '../components/ui/Button'
import StatusBadge from '../components/ui/StatusBadge'
import { TAGLINE } from '../data/mockData'

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Report in 60 Seconds',
    description:
      'Log what you lost or found with quick clues, location pins, and an optional photo.',
    icon: Radar,
    accent: 'from-blue-600 to-blue-500',
  },
  {
    step: '02',
    title: 'AI Clue & Photo Matching',
    description:
      'Our AI detective compares visual features, brand cues, timestamps, and proximity.',
    icon: Sparkles,
    accent: 'from-blue-600 to-purple-600',
  },
  {
    step: '03',
    title: 'Verify & Handover Safely',
    description:
      'Confirm ownership details in protected chat and coordinate a safe campus or local return.',
    icon: ShieldCheck,
    accent: 'from-purple-600 to-indigo-600',
  },
]

const QUICK_ROUTES = [
  {
    title: 'Dashboard',
    description: 'Track your active lost & found cases, status alerts, and recovery progress.',
    to: '/dashboard',
    icon: LayoutDashboard,
    badge: 'Case Hub',
  },
  {
    title: 'AI Matches',
    description: 'Inspect ranked Lost ↔ Found pairs with confidence scores and shared clues.',
    to: '/matches',
    icon: Sparkles,
    badge: 'Demo Preview',
  },
  {
    title: 'Verification Chat',
    description: 'Confirm hidden item details and arrange a safe handover with finders.',
    to: '/chat',
    icon: MessageSquare,
    badge: 'Protected',
  },
]

export default function HomePage() {
  return (
    <div>
      {/* Hero section */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-navy-900/90 px-3.5 py-1.5 text-xs font-semibold text-blue-200">
              <Sparkles className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
              AI-Powered Lost &amp; Found Recovery
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              {TAGLINE}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              The Lost &amp; Found Detective pairs smart visual &amp; clue matching with
              guided verification chat—turning scattered lost-and-found posts into fast,
              trustworthy recoveries.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                variant="primary"
                size="lg"
                to="/report-lost"
                leftIcon={Radar}
                rightIcon={ArrowRight}
              >
                Report Lost Item
              </Button>
              <Button
                variant="outline"
                size="lg"
                to="/report-found"
                leftIcon={FilePlus2}
                className="border-navy-700 bg-navy-900/80 text-white hover:border-blue-400 hover:bg-navy-800"
              >
                Report Found Item
              </Button>
              <Button
                variant="ghost"
                size="lg"
                to="/matches"
                className="text-slate-200 hover:bg-navy-800 hover:text-white"
              >
                Browse AI Matches
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-navy-800 pt-7 sm:max-w-lg">
              <div>
                <p className="text-2xl font-bold text-white">94%</p>
                <p className="text-xs text-slate-400">Top match accuracy</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-300">&lt; 2m</p>
                <p className="text-xs text-slate-400">Guided report flow</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-300">24/7</p>
                <p className="text-xs text-slate-400">Automated clue scan</p>
              </div>
            </div>
          </div>

          {/* Interactive detective match preview card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-navy-700/80 bg-navy-900/90 p-5 shadow-2xl backdrop-blur-sm sm:p-6">
              <div className="flex items-center justify-between border-b border-navy-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">Demo Match Preview</p>
                    <p className="text-xs text-slate-400">DEMO DATA &bull; Simulated Score</p>
                  </div>
                </div>
                <span className="rounded-full bg-purple-500/20 px-3 py-1 text-xs font-bold text-purple-200 ring-1 ring-purple-400/40">
                  92% Demo Score
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="rounded-2xl border border-navy-800 bg-navy-950/70 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <StatusBadge tone="lost">Lost Report (Demo)</StatusBadge>
                    <span className="text-xs text-slate-400">09:15 AM</span>
                  </div>
                  <p className="mt-2 font-semibold text-white">
                    Samsung Galaxy S24 Ultra (Titanium Black)
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    Engineering Library, 2nd Floor
                  </p>
                </div>

                <div className="rounded-2xl border border-blue-500/30 bg-navy-950/70 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <StatusBadge tone="found">Found Report (Demo)</StatusBadge>
                    <span className="text-xs text-slate-400">09:50 AM</span>
                  </div>
                  <p className="mt-2 font-semibold text-white">
                    Black Samsung S24 Ultra (Camera Lens Scuff)
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
                    Science Building Lobby (120m away)
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-navy-950/80 p-3.5">
                <p className="text-xs font-semibold text-slate-300">Distinguishing Clues (Demo)</p>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-400 shrink-0" aria-hidden="true" />
                    Titanium Black &amp; 6mm scratch near camera lens
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-purple-400 shrink-0" aria-hidden="true" />
                    Within 35 minutes &amp; 120m walking radius
                  </li>
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <Button variant="primary" size="sm" to="/matches" className="w-full">
                  Inspect Full Match
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Search */}
      <GlobalSearchSection />

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-blue-600 uppercase">
            How It Works
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            Built to turn anxious searches into fast reunions
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Every report enters an AI-assisted investigation pipeline designed for clarity,
            speed, and verified safety.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {WORKFLOW_STEPS.map(({ step, title, description, icon: Icon, accent }) => (
            <div
              key={step}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-sm`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-bold text-slate-300">{step}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Workspace Routes */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-wider text-purple-600 uppercase">
                Explore Workspace
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-navy-900">
                Everything ready for your investigation
              </h2>
            </div>
            <Button variant="outline" size="sm" to="/dashboard" rightIcon={ArrowRight}>
              Open Dashboard
            </Button>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {QUICK_ROUTES.map(({ title, description, to, icon: Icon, badge }) => (
              <Link
                key={to}
                to={to}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-blue-300 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white group-hover:bg-blue-600 transition-colors">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-semibold text-purple-700 ring-1 ring-purple-200">
                      {badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-navy-900">{title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 group-hover:text-purple-600">
                  Open {title}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

