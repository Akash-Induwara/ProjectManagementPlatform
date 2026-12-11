import { format, isPast, isToday } from 'date-fns'
import { ArrowRight, CalendarClock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '@/components/ui'
import { TaskPriorityBadge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'
import type { ProjectTask } from '@/types'

interface UpcomingDeadlinesProps {
  tasks: ProjectTask[]
  onTaskClick: (task: ProjectTask) => void
}

export function UpcomingDeadlines({
  tasks,
  onTaskClick,
}: UpcomingDeadlinesProps) {
  const upcoming = tasks
    .filter((task) => task.status !== 'Done' && task.dueDate)
    .sort(
      (a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime()
    )
    .slice(0, 5)

  return (
    <Card className="h-full">
      <CardHeader className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-slate-900">Upcoming</h2>
          <p className="mt-0.5 text-sm text-slate-500">Your next deadlines</p>
        </div>
        <Link
          to="/tasks"
          className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 underline-offset-4 hover:underline"
        >
          All tasks
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </CardHeader>

      <CardContent className="p-0">
        {upcoming.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <CalendarClock className="h-9 w-9 text-slate-300" aria-hidden="true" />
            <p className="mt-2 text-sm font-medium text-slate-700">
              No deadlines coming up
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Tasks assigned to you will show up here.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {upcoming.map((task) => {
              const due = new Date(task.dueDate!)
              const overdue = isPast(due) && !isToday(due)

              return (
                <li key={task.id}>
                  <button
                    type="button"
                    onClick={() => onTaskClick(task)}
                    className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-slate-50"
                  >
                    <span
                      className={cn(
                        'grid w-12 shrink-0 place-items-center rounded-lg px-1 py-1 text-center',
                        overdue
                          ? 'bg-rose-50 text-rose-700'
                          : isToday(due)
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                      )}
                    >
                      <span className="text-[10px] font-medium uppercase">
                        {overdue ? 'Overdue' : format(due, 'MMM')}
                      </span>
                      <span className="text-sm font-semibold tabular-nums">
                        {format(due, 'd')}
                      </span>
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-slate-900">
                        {task.title}
                      </span>
                      <span className="block truncate text-xs text-slate-500">
                        {task.projectName}
                      </span>
                    </span>

                    <TaskPriorityBadge priority={task.priority} />
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
