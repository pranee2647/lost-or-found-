import { Compass } from 'lucide-react'
import Button from '../components/ui/Button'

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 text-white shadow-sm">
        <Compass className="h-8 w-8 text-purple-300" aria-hidden="true" />
      </div>
      <p className="mt-6 text-xs font-bold tracking-wider text-blue-600 uppercase">
        404 &bull; Case Not Found
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
        This trail went cold
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        The page you are looking for does not exist or may have moved. Head back home to
        continue your search.
      </p>
      <div className="mt-7 flex items-center gap-3">
        <Button variant="primary" to="/">
          Back to Home
        </Button>
        <Button variant="outline" to="/dashboard">
          Open Dashboard
        </Button>
      </div>
    </div>
  )
}

