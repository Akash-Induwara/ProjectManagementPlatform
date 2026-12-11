import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  title: string
  value: number | string
  icon: LucideIcon
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'gray'
  subtitle?: string
}

const colors = {
  blue: 'bg-blue-50 text-blue-600',
  green: 'bg-emerald-50 text-emerald-600',
  yellow: 'bg-amber-50 text-amber-600',
  red: 'bg-rose-50 text-rose-600',
  purple: 'bg-indigo-50 text-indigo-600',
  gray: 'bg-slate-100 text-slate-600',
}

export function StatCard({
  title,
  value,
  icon: Icon,
  color = 'blue',
  subtitle,
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/[0.03] sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500 sm:text-sm">
            {title}
          </p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums sm:mt-2 sm:text-3xl">
            {value}
          </p>
        </div>
        <span
          className={cn(
            'grid h-9 w-9 shrink-0 place-items-center rounded-lg sm:h-10 sm:w-10',
            colors[color]
          )}
        >
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
        </span>
      </div>
      {subtitle && (
        <p className="mt-2.5 text-[11px] leading-snug text-slate-500 sm:mt-3 sm:text-xs">
          {subtitle}
        </p>
      )}
    </div>
  )
}
