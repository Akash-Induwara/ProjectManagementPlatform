import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info'
  className?: string
}

export function Badge({
  children,
  variant = 'default',
  className,
}: BadgeProps) {
  const variants = {
    default: 'bg-slate-100 text-slate-700 ring-slate-200',
    success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    warning: 'bg-amber-50 text-amber-700 ring-amber-200',
    danger: 'bg-rose-50 text-rose-700 ring-rose-200',
    info: 'bg-blue-50 text-blue-700 ring-blue-200',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}

const PROJECT_STATUS = {
  Active: { label: 'Active', variant: 'info', dot: 'bg-blue-500' },
  OnHold: { label: 'On Hold', variant: 'warning', dot: 'bg-amber-500' },
  Completed: { label: 'Completed', variant: 'success', dot: 'bg-emerald-500' },
  Archived: { label: 'Archived', variant: 'default', dot: 'bg-slate-400' },
} as const

interface ProjectStatusBadgeProps {
  status: keyof typeof PROJECT_STATUS
}

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  const config = PROJECT_STATUS[status]

  return (
    <Badge variant={config.variant}>
      <span
        className={cn('h-1.5 w-1.5 rounded-full', config.dot)}
        aria-hidden="true"
      />
      {config.label}
    </Badge>
  )
}

const TASK_PRIORITY = {
  Low: { variant: 'default', dot: 'bg-slate-400' },
  Medium: { variant: 'info', dot: 'bg-blue-500' },
  High: { variant: 'warning', dot: 'bg-amber-500' },
  Critical: { variant: 'danger', dot: 'bg-rose-500' },
} as const

interface TaskPriorityBadgeProps {
  priority: keyof typeof TASK_PRIORITY
}

export function TaskPriorityBadge({ priority }: TaskPriorityBadgeProps) {
  const config = TASK_PRIORITY[priority]

  return (
    <Badge variant={config.variant}>
      <span
        className={cn('h-1.5 w-1.5 rounded-full', config.dot)}
        aria-hidden="true"
      />
      {priority}
    </Badge>
  )
}
