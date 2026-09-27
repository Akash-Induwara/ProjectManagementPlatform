import { useDroppable } from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { cn } from '@/lib/utils'
import { SortableTaskCard } from './TaskCard'
import type { ProjectTask } from '@/types'

interface KanbanColumnProps {
  id: string
  title: string
  tasks: ProjectTask[]
  color: string
  onTaskClick?: (task: ProjectTask) => void
}

export function KanbanColumn({
  id,
  title,
  tasks,
  color,
  onTaskClick,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div className="flex flex-col bg-gray-50 rounded-lg min-w-[280px] w-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn('h-2.5 w-2.5 rounded-full', color)} />
          <h3 className="font-semibold text-sm text-gray-900">{title}</h3>
          <span className="text-xs font-medium text-gray-500 bg-white px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
      </div>

      {/* Tasks container */}
      <div
        ref={setNodeRef}
        className={cn(
          'flex-1 p-2 space-y-2 overflow-y-auto min-h-[200px] max-h-[calc(100vh-280px)]',
          'transition-colors',
          isOver && 'bg-blue-50/50'
        )}
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.length === 0 ? (
            <div
              className={cn(
                'flex items-center justify-center h-32 rounded-lg border-2 border-dashed',
                'text-xs text-gray-400',
                isOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300'
              )}
            >
              {isOver ? 'Drop here' : 'No tasks'}
            </div>
          ) : (
            tasks.map((task) => (
              <SortableTaskCard
                key={task.id}
                task={task}
                onClick={onTaskClick}
              />
            ))
          )}
        </SortableContext>
      </div>
    </div>
  )
}