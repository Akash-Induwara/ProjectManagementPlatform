import { format } from 'date-fns'
import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui'
import { Avatar } from '@/components/ui/Avatar'
import { TaskPriorityBadge } from '@/components/ui/Badge'
import type { ProjectTask } from '@/types'

const STATUS_LABELS: Record<ProjectTask['status'], string> = {
  Todo: 'To Do',
  InProgress: 'In Progress',
  Review: 'In Review',
  Done: 'Done',
}

interface TaskDetailsViewProps {
  task: ProjectTask
  isDeleting: boolean
  onDelete: () => void
  onEdit: () => void
}

export function TaskDetailsView({
  task,
  isDeleting,
  onDelete,
  onEdit,
}: TaskDetailsViewProps) {
  return (
    <>
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <TaskPriorityBadge priority={task.priority} />
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
            {STATUS_LABELS[task.status]}
          </span>
        </div>
        <h2 className="text-xl font-semibold text-slate-900">{task.title}</h2>
      </div>

      {task.description && (
        <div>
          <h3 className="mb-1 text-sm font-medium text-slate-700">Description</h3>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
            {task.description}
          </p>
        </div>
      )}

      <dl className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-slate-500">Project</dt>
          <dd className="mt-0.5 text-sm font-medium text-slate-900">
            {task.projectName}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-slate-500">Story points</dt>
          <dd className="mt-0.5 text-sm font-medium text-slate-900">
            {task.storyPoints ?? 'Not set'}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-slate-500">Due date</dt>
          <dd className="mt-0.5 text-sm font-medium text-slate-900">
            {task.dueDate
              ? format(new Date(task.dueDate), 'MMM d, yyyy')
              : 'No due date'}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-slate-500">Assignee</dt>
          <dd className="mt-0.5 text-sm font-medium text-slate-900">
            {task.assignee ? (
              <span className="flex items-center gap-2">
                <Avatar
                  name={task.assignee.fullName}
                  src={task.assignee.profilePictureUrl}
                  size="sm"
                  className="h-6 w-6 text-[10px]"
                />
                {task.assignee.fullName}
              </span>
            ) : (
              'Unassigned'
            )}
          </dd>
        </div>
      </dl>

      <p className="border-t border-slate-100 pt-4 text-xs text-slate-500">
        Created by {task.createdBy.fullName} on{' '}
        {format(new Date(task.createdAt), 'MMM d, yyyy')}
      </p>

      <div className="flex flex-wrap justify-between gap-3 border-t border-slate-100 pt-4">
        <Button
          variant="outline"
          onClick={onDelete}
          isLoading={isDeleting}
          className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Delete
        </Button>
        <Button onClick={onEdit}>
          <Pencil className="h-4 w-4" aria-hidden="true" />
          Edit Task
        </Button>
      </div>
    </>
  )
}
