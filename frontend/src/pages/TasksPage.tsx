import { useState } from 'react'
import { Link } from 'react-router-dom'
import { isPast, isToday } from 'date-fns'
import {
  AlertCircle,
  CheckCircle2,
  CheckSquare,
  Circle,
  Clock,
  Eye,
} from 'lucide-react'
import { Button, Card, CardContent } from '@/components/ui'
import { TaskCard } from '@/components/tasks/TaskCard'
import { TaskDetailsModal } from '@/components/tasks/TaskDetailsModal'
import { useMyTasks } from '@/hooks/useTasks'
import { cn } from '@/lib/utils'
import type { ProjectTask } from '@/types'

const STATUS_CONFIG = {
  Todo: {
    label: 'To Do',
    icon: Circle,
    color: 'text-slate-500',
    bg: 'bg-slate-50',
    dot: 'bg-slate-400',
  },
  InProgress: {
    label: 'In Progress',
    icon: Clock,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    dot: 'bg-blue-500',
  },
  Review: {
    label: 'In Review',
    icon: Eye,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    dot: 'bg-amber-500',
  },
  Done: {
    label: 'Done',
    icon: CheckCircle2,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    dot: 'bg-emerald-500',
  },
} as const

export function TasksPage() {
  const { data: tasks, isLoading, error, refetch } = useMyTasks()
  const [selectedTask, setSelectedTask] = useState<ProjectTask | null>(null)

  const groupedTasks = {
    Todo: tasks?.filter((task) => task.status === 'Todo') ?? [],
    InProgress: tasks?.filter((task) => task.status === 'InProgress') ?? [],
    Review: tasks?.filter((task) => task.status === 'Review') ?? [],
    Done: tasks?.filter((task) => task.status === 'Done') ?? [],
  }

  const overdueCount =
    tasks?.filter(
      (task) =>
        task.dueDate &&
        isPast(new Date(task.dueDate)) &&
        !isToday(new Date(task.dueDate)) &&
        task.status !== 'Done'
    ).length ?? 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          My Tasks
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {tasks?.length ?? 0} tasks assigned to you across your projects.
        </p>
      </div>

      {overdueCount > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3">
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-rose-600"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-medium text-rose-800">
              {overdueCount} overdue {overdueCount === 1 ? 'task' : 'tasks'}
            </p>
            <p className="text-sm text-rose-700">
              These need a new due date or a quick update.
            </p>
          </div>
        </div>
      )}

      {!isLoading && !error && (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Object.entries(STATUS_CONFIG).map(([status, config]) => {
            const count =
              groupedTasks[status as keyof typeof groupedTasks].length
            const Icon = config.icon
            return (
              <Card key={status}>
                <CardContent className="flex items-center gap-3 py-4">
                  <span
                    className={cn(
                      'grid h-9 w-9 place-items-center rounded-lg',
                      config.bg
                    )}
                  >
                    <Icon
                      className={cn('h-4 w-4', config.color)}
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="text-xs text-slate-500">{config.label}</p>
                    <p className="text-lg font-semibold text-slate-900 tabular-nums">
                      {count}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {isLoading && (
        <div
          className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4"
          aria-busy="true"
          aria-label="Loading tasks"
        >
          {[...Array(4)].map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="mb-4 h-5 w-24 rounded bg-slate-200" />
              <div className="space-y-2">
                {[...Array(2)].map((_, cardIndex) => (
                  <div key={cardIndex} className="h-24 rounded-lg bg-slate-100" />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="font-medium text-rose-700">Failed to load tasks</p>
            <p className="mt-1 text-sm text-slate-500">
              Check the API connection and try again.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => refetch()}
            >
              Try Again
            </Button>
          </CardContent>
        </Card>
      )}

      {!isLoading && !error && tasks?.length === 0 && (
        <Card>
          <CardContent className="py-16 text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
              <CheckSquare className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">
              Nothing assigned to you yet
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Open a project to create a task and assign it to yourself.
            </p>
            <Link to="/projects" className="mt-6 inline-block">
              <Button variant="outline">Browse Projects</Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {!isLoading && !error && tasks && tasks.length > 0 && (
        <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 xl:grid-cols-4">
          {Object.entries(STATUS_CONFIG).map(([status, config]) => {
            const statusTasks = groupedTasks[status as keyof typeof groupedTasks]
            const Icon = config.icon

            return (
              <section
                key={status}
                className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/80"
              >
                <div className="flex items-center justify-between px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <Icon
                      className={cn('h-4 w-4', config.color)}
                      aria-hidden="true"
                    />
                    <h2 className="text-sm font-semibold text-slate-700">
                      {config.label}
                    </h2>
                  </div>
                  <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500 ring-1 ring-inset ring-slate-200 tabular-nums">
                    {statusTasks.length}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-2 p-2">
                  {statusTasks.length === 0 ? (
                    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-slate-200 px-3 py-8 text-center text-xs text-slate-500">
                      Nothing here
                    </div>
                  ) : (
                    statusTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onClick={setSelectedTask}
                      />
                    ))
                  )}
                </div>
              </section>
            )
          })}
        </div>
      )}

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
