import type { ReactNode } from 'react'
import { Check, LayoutDashboard } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BrandMark } from '@/components/ui/Brand'

const FEATURES = [
  'Kanban boards with drag and drop',
  'Project progress at a glance',
  'Roles, assignments and due dates',
]

const PREVIEW_COLUMNS = [
  { label: 'To Do', count: 2, cards: 2 },
  { label: 'In progress', count: 2, cards: 3 },
  { label: 'Done', count: 3, cards: 2 },
]

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-slate-950 px-12 py-10 text-white lg:flex">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.35),transparent_55%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:32px_32px]"
          aria-hidden="true"
        />

        <BrandMark tone="dark" className="relative" />

        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
            Project management
          </p>
          <h1 className="mt-4 max-w-md text-4xl font-semibold leading-tight tracking-tight">
            Plan work. Track progress. Ship together.
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-slate-300">
            One workspace for projects, tasks and the people doing the work.
          </p>

          <div className="mt-9 max-w-md rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-sm font-medium">
                <LayoutDashboard className="h-4 w-4 text-blue-300" aria-hidden="true" />
                Website Redesign
              </div>
              <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[11px] font-medium text-blue-200">
                In progress
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {PREVIEW_COLUMNS.map((column) => (
                <div key={column.label} className="rounded-lg bg-white/[0.04] p-2">
                  <p className="flex items-center justify-between text-[10px] uppercase tracking-wide text-slate-400">
                    {column.label}
                    <span>{column.count}</span>
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {Array.from({ length: column.cards }).map((_, index) => (
                      <div
                        key={index}
                        className={cn(
                          'h-1.5 rounded-full',
                          index === 0 ? 'bg-white/15' : 'bg-white/10',
                          index === 1 && 'w-4/5',
                          index === 2 && 'w-3/5'
                        )}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ul className="mt-8 space-y-2.5">
            {FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-2.5 text-sm text-slate-300">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-blue-500/20 text-blue-300">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-slate-500">
          Built with .NET 10, React 19 and PostgreSQL.
        </p>
      </aside>

      <main className="flex min-h-screen flex-col px-6 py-8 sm:px-10">
        <BrandMark className="lg:hidden" />
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">{children}</div>
        </div>
        <p className="text-center text-xs text-slate-400">
          © {new Date().getFullYear()} ProjectHub
        </p>
      </main>
    </div>
  )
}
