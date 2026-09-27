import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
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
  { id: 'Todo', title: 'To Do', color: 'bg-gray-400' },
  { id: 'InProgress', title: 'In Progress', color: 'bg-blue-500' },
  { id: 'Review', title: 'In Review', color: 'bg-yellow-500' },
  { id: 'Done', title: 'Done', color: 'bg-green-500' },
]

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
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((t) => t.id === event.active.id)
    if (task) setActiveTask(task)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveTask(null)

    if (!over) return

    const taskId = active.id as string
    const overId = over.id as string

    // Find which column the task was dropped into
    // overId could be a column id or another task id
    let targetStatus = overId
    const overTask = tasks.find((t) => t.id === overId)
    if (overTask) {
      targetStatus = overTask.status
    }

    // Check if it's a valid column
    const validStatuses = ['Todo', 'InProgress', 'Review', 'Done']
    if (!validStatuses.includes(targetStatus)) return

    const task = tasks.find((t) => t.id === taskId)
    if (!task || task.status === targetStatus) return

    // Optimistic update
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {COLUMNS.map((column) => (
          <KanbanColumn
            key={column.id}
            id={column.id}
            title={column.title}
            color={column.color}
            tasks={tasks.filter((t) => t.status === column.id)}
            onTaskClick={onTaskClick}
          />
        ))}
      </div>

      {/* Drag overlay - shows card while dragging */}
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