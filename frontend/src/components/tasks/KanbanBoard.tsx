import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { KanbanColumn } from './KanbanColumn'
import { TaskCard } from './TaskCard'
import { useUpdateTaskStatus } from '@/hooks/useTasks'
import type { ProjectTask } from '@/types'

interface KanbanBoardProps {
  projectId: string
  tasks: ProjectTask[]
  onTaskClick?: (task: ProjectTask) => void
}

const COLUMNS = [
  { id: 'Todo', title: 'To Do', color: 'bg-slate-400' },
  { id: 'InProgress', title: 'In Progress', color: 'bg-blue-500' },
  { id: 'Review', title: 'In Review', color: 'bg-amber-500' },
  { id: 'Done', title: 'Done', color: 'bg-emerald-500' },
]

const VALID_STATUSES = COLUMNS.map((column) => column.id)

export function KanbanBoard({
  projectId,
  tasks,
  onTaskClick,
}: KanbanBoardProps) {
  const [activeTask, setActiveTask] = useState<ProjectTask | null>(null)
  const updateStatusMutation = useUpdateTaskStatus(projectId)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((candidate) => candidate.id === event.active.id)
    if (task) setActiveTask(task)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveTask(null)

    if (!over) return

    const taskId = active.id as string
    const overId = over.id as string

    const overTask = tasks.find((task) => task.id === overId)
    const targetStatus = overTask ? overTask.status : overId

    if (!VALID_STATUSES.includes(targetStatus)) return

    const task = tasks.find((candidate) => candidate.id === taskId)
    if (!task || task.status === targetStatus) return

    updateStatusMutation.mutate({
      id: taskId,
      data: { status: targetStatus },
    })
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {COLUMNS.map((column) => (
          <KanbanColumn
            key={column.id}
            id={column.id}
            title={column.title}
            color={column.color}
            tasks={tasks.filter((task) => task.status === column.id)}
            onTaskClick={onTaskClick}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <div className="w-[280px]">
            <TaskCard task={activeTask} isDragging />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
