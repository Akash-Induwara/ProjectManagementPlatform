import { useState } from 'react'
import { CheckSquare, Clock, Eye, CheckCircle2, Circle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui'
import { TaskCard } from '@/components/tasks/TaskCard'
import { TaskDetailsModal } from '@/components/tasks/TaskDetailsModal'
import { useMyTasks } from '@/hooks/useTasks'
import { cn } from '@/lib/utils'
import type { ProjectTask } from '@/types'

const STATUS_CONFIG = {
  Todo: {
    label: 'To Do',
    icon: Circle,
    color: 'text-gray-500',
    bg: 'bg-gray-50',
  },
  InProgress: {
    label: 'In Progress',
    icon: Clock,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  Review: {
    label: 'In Review',
    icon: Eye,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
  },
  Done: {
    label: 'Done',
    icon: CheckCircle2,
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
} as const

export function TasksPage() {
  const { data: tasks, isLoading, error } = useMyTasks()
  const [selectedTask, setSelectedTask] = useState<ProjectTask | null>(null)

  // Group tasks by status
  const groupedTasks = {
    Todo: tasks?.filter((t) => t.status === 'Todo') || [],
    InProgress: tasks?.filter((t) => t.status === 'InProgress') || [],
    Review: tasks?.filter((t) => t.status === 'Review') || [],
    Done: tasks?.filter((t) => t.status === 'Done') || [],
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
        <p className="text-gray-600 mt-1">
          All tasks assigned to you across your projects
        </p>
      </div>

      {/* Stats Summary */}
      {!isLoading && tasks && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(STATUS_CONFIG).map(([status, config]) => {
            const count = groupedTasks[status as keyof typeof groupedTasks].length
            const Icon = config.icon
            return (
              <Card key={status}>
                <CardContent className="flex items-center gap-3">
                  <div
                    className={cn(
                      'h-10 w-10 rounded-lg flex items-center justify-center',
                      config.bg
                    )}
                  >
                    <Icon className={cn('h-5 w-5', config.color)} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{config.label}</p>
                    <p className="text-xl font-bold text-gray-900">{count}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg border p-4 animate-pulse">
              <div className="h-5 bg-gray-200 rounded w-24 mb-4" />
              <div className="space-y-2">
                {[...Array(2)].map((_, j) => (
                  <div key={j} className="h-20 bg-gray-200 rounded" />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-red-600 font-medium">Failed to load tasks</p>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {!isLoading && !error && tasks?.length === 0 && (
        <Card>
          <CardContent className="py-16 text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-blue-50 mb-4">
              <CheckSquare className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              No tasks assigned to you
            </h3>
            <p className="text-sm text-gray-500">
              Tasks assigned to you will appear here
            </p>
          </CardContent>
        </Card>
      )}

      {/* Tasks by Status */}
      {!isLoading && tasks && tasks.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(STATUS_CONFIG).map(([status, config]) => {
            const statusTasks = groupedTasks[status as keyof typeof groupedTasks]
            if (statusTasks.length === 0) return null

            const Icon = config.icon
            return (
              <div
                key={status}
                className="bg-gray-50 rounded-lg p-3 min-h-[300px]"
              >
                <div className="flex items-center gap-2 mb-3 px-1">
                  <Icon className={cn('h-4 w-4', config.color)} />
                  <h3 className="font-semibold text-sm text-gray-900">
                    {config.label}
                  </h3>
                  <span className="text-xs font-medium text-gray-500 bg-white px-2 py-0.5 rounded-full">
                    {statusTasks.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {statusTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onClick={setSelectedTask}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Task Details Modal */}
      <TaskDetailsModal
        key={selectedTask?.id}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        task={selectedTask}
        projectId={selectedTask?.projectId || ''}
      />
    </div>
  )
}