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
    <section className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/80">
      <div className="flex items-center justify-between px-3 py-2.5">
        <div className="flex items-center gap-2">
          <span className={cn('h-2 w-2 rounded-full', color)} aria-hidden="true" />
          <h3 className="text-sm font-semibold text-slate-700">{title}</h3>
        </div>
        <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500 ring-1 ring-inset ring-slate-200 tabular-nums">
          {tasks.length}
        </span>
      </div>

      <div
        ref={setNodeRef}
        className={cn(
          'flex min-h-[180px] flex-1 flex-col gap-2 overflow-y-auto p-2 transition-colors',
          isOver && 'bg-blue-50/60'
        )}
      >
        <SortableContext
          items={tasks.map((task) => task.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.length === 0 ? (
            <div
              className={cn(
                'flex flex-1 items-center justify-center rounded-lg border border-dashed px-3 py-8 text-center text-xs',
                isOver
                  ? 'border-blue-400 bg-blue-50 text-blue-700'
                  : 'border-slate-200 text-slate-500'
              )}
            >
              {isOver ? 'Drop the card here' : 'No tasks in this column'}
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
    </section>
  )
}
