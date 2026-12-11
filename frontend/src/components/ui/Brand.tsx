import { cn } from '@/lib/utils'

export function BrandMark({
  className,
  tone = 'light',
}: {
  className?: string
  tone?: 'light' | 'dark'
}) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-600 text-white shadow-sm">
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <rect x="8" y="8" width="4" height="16" rx="1.5" fill="currentColor" />
          <rect
            x="14"
            y="8"
            width="4"
            height="10"
            rx="1.5"
            fill="currentColor"
            opacity="0.55"
          />
          <rect x="20" y="8" width="4" height="13" rx="1.5" fill="currentColor" />
        </svg>
      </span>
      <span
        className={cn(
          'text-[15px] font-semibold tracking-tight',
          tone === 'dark' ? 'text-white' : 'text-slate-900'
        )}
      >
        ProjectHub
      </span>
    </div>
  )
}
