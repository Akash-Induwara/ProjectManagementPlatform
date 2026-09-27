import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Calendar, GripVertical } from 'lucide-react'
import { format } from 'date-fns'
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
  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== 'Done'

  return (
    <div
      onClick={() => onClick?.(task)}
      className={cn(
        'bg-white rounded-lg border border-gray-200 p-3 cursor-pointer',
        'hover:shadow-md hover:border-blue-300 transition-all',
        isDragging && 'shadow-2xl rotate-2 opacity-90'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="text-sm font-medium text-gray-900 line-clamp-2 flex-1">
          {task.title}
        </h4>
        <TaskPriorityBadge priority={task.priority} />
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-gray-500 line-clamp-2 mb-3">
          {task.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          {task.dueDate && (
            <div
              className={cn(
                'flex items-center gap-1',
                isOverdue && 'text-red-600 font-medium'
              )}
            >
              <Calendar className="h-3 w-3" />
              <span>{format(new Date(task.dueDate), 'MMM d')}</span>
            </div>
          )}
          {task.storyPoints && (
            <span className="px-1.5 py-0.5 bg-gray-100 rounded text-[10px] font-medium">
              {task.storyPoints} SP
            </span>
          )}
        </div>

        {task.assignee && (
          <Avatar
            name={task.assignee.fullName}
            src={task.assignee.profilePictureUrl}
            size="sm"
            className="h-6 w-6 text-[10px]"
          />
        )}
      </div>
    </div>
  )
}

// Sortable version for drag & drop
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
    <div
      ref={setNodeRef}
      style={style}
      className="relative group"
      {...attributes}
    >
      {/* Drag handle - appears on hover */}
      <div
        {...listeners}
        className={cn(
          'absolute left-1 top-1/2 -translate-y-1/2 z-10 p-1',
          'opacity-0 group-hover:opacity-100 transition-opacity',
          'cursor-grab active:cursor-grabbing',
          'text-gray-400 hover:text-gray-600'
        )}
      >
        <GripVertical className="h-4 w-4" />
      </div>

      <div className="pl-6">
        <TaskCard task={task} isDragging={isDragging} onClick={onClick} />
      </div>
    </div>
  )
}