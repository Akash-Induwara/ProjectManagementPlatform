import { Link } from 'react-router-dom'
import { Compass, FolderKanban, Home } from 'lucide-react'
import { Button } from '@/components/ui'

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center py-12">
      <div className="max-w-md text-center">
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
          <Compass className="h-8 w-8 text-slate-500" aria-hidden="true" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
          Error 404
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          This page moved or never existed
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Check the address, or head back to your workspace.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/dashboard">
            <Button>
              <Home className="h-4 w-4" aria-hidden="true" />
              Back to Dashboard
            </Button>
          </Link>
          <Link to="/projects">
            <Button variant="outline">
              <FolderKanban className="h-4 w-4" aria-hidden="true" />
              View Projects
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
