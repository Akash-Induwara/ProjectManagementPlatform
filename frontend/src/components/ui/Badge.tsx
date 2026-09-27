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
    default: 'bg-gray-100 text-gray-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    danger: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full',
        'text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}

// Project status badge with automatic color
interface ProjectStatusBadgeProps {
  status: 'Active' | 'OnHold' | 'Completed' | 'Archived'
}

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  const variantMap = {
    Active: 'info' as const,
    OnHold: 'warning' as const,
    Completed: 'success' as const,
    Archived: 'default' as const,
  }

  const labelMap = {
    Active: 'Active',
    OnHold: 'On Hold',
    Completed: 'Completed',
    Archived: 'Archived',
  }

  return <Badge variant={variantMap[status]}>{labelMap[status]}</Badge>
}

// Task priority badge
interface TaskPriorityBadgeProps {
  priority: 'Low' | 'Medium' | 'High' | 'Critical'
}

export function TaskPriorityBadge({ priority }: TaskPriorityBadgeProps) {
  const variantMap = {
    Low: 'default' as const,
    Medium: 'info' as const,
    High: 'warning' as const,
    Critical: 'danger' as const,
  }

  return <Badge variant={variantMap[priority]}>{priority}</Badge>
}