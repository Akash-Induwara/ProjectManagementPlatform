import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Calendar, GripVertical } from 'lucide-react'
import { format, isPast, isToday } from 'date-fns'
import { Avatar } from '@/components/ui/Avatar'
import { TaskPriorityBadge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'
import type { ProjectTask } from '@/types'

interface TaskCardProps {
  task: ProjectTask
  isDragging?: boolean
  onClick?: (task: ProjectTask) => void
}

export function TaskCard({ task, isDragging, onClick }: TaskCardProps) {
  const overdue =
    task.dueDate &&
    isPast(new Date(task.dueDate)) &&
    !isToday(new Date(task.dueDate)) &&
    task.status !== 'Done'

  return (
    <button
      type="button"
      onClick={() => onClick?.(task)}
      disabled={!onClick}
      className={cn(
        'w-full rounded-lg border border-slate-200 bg-white p-3 text-left',
        'transition-[border-color,box-shadow] duration-150',
        onClick &&
          'cursor-pointer hover:border-blue-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40',
        isDragging && 'rotate-2 opacity-90 shadow-2xl'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <h4 className="line-clamp-2 flex-1 text-sm font-medium text-slate-900">
          {task.title}
        </h4>
        <TaskPriorityBadge priority={task.priority} />
      </div>

      {task.description && (
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {task.description}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          {task.dueDate && (
            <span
              className={cn(
                'inline-flex items-center gap-1',
                overdue && 'font-medium text-rose-600'
              )}
            >
              <Calendar className="h-3 w-3" aria-hidden="true" />
              {format(new Date(task.dueDate), 'MMM d')}
            </span>
          )}
          {task.storyPoints != null && (
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
              {task.storyPoints} SP
            </span>
          )}
        </div>

        {task.assignee && (
          <>
            <span className="sr-only">Assigned to {task.assignee.fullName}</span>
            <Avatar
              name={task.assignee.fullName}
              src={task.assignee.profilePictureUrl}
              size="sm"
              className="h-6 w-6 text-[10px]"
            />
          </>
        )}
      </div>
    </button>
  )
}

interface SortableTaskCardProps {
  task: ProjectTask
  onClick?: (task: ProjectTask) => void
}

export function SortableTaskCard({ task, onClick }: SortableTaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} className="group relative">
      <button
        type="button"
        {...attributes}
        {...listeners}
        className={cn(
          'absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded p-1',
          'cursor-grab text-slate-400 transition-opacity',
          'hover:text-slate-600 focus-visible:opacity-100 active:cursor-grabbing',
          '[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100'
        )}
        aria-label={`Reorder ${task.title}`}
      >
        <GripVertical className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="pl-5">
        <TaskCard task={task} isDragging={isDragging} onClick={onClick} />
      </div>
    </div>
  )
}
