import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react'
import { Button } from '@/components/ui'
import { Card, CardContent } from '@/components/ui'
import { Avatar } from '@/components/ui/Avatar'
import { ProjectStatusBadge } from '@/components/ui/Badge'
import { KanbanBoard } from '@/components/tasks/KanbanBoard'
import { CreateTaskModal } from '@/components/tasks/CreateTaskModal'
import { TaskDetailsModal } from '@/components/tasks/TaskDetailsModal'
import { useProject, useDeleteProject } from '@/hooks/useProjects'
import { UpdateProjectModal } from '@/components/projects/UpdateProjectModal'
import { useTasksByProject } from '@/hooks/useTasks'
import type { ProjectTask } from '@/types/task.types'

export function ProjectDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<ProjectTask | null>(null)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  const { data: project, isLoading: projectLoading } = useProject(id!)
  const { data: tasks, isLoading: tasksLoading } = useTasksByProject(id!)
  const deleteMutation = useDeleteProject()

  const handleDelete = () => {
    if (
      confirm(
        'Delete this project? Tasks inside it will be removed from your workspace. This cannot be undone.'
      )
    ) {
      deleteMutation.mutate(id!, {
        onSuccess: () => navigate('/projects'),
      })
    }
  }

  if (projectLoading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-4 w-36 rounded bg-slate-200" />
        <div className="h-40 rounded-xl border border-slate-200 bg-white" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="h-72 rounded-xl bg-slate-100" />
          ))}
        </div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg font-semibold text-slate-900">Project not found</p>
        <p className="mt-1 text-sm text-slate-500">
          It may have been deleted, or the link is out of date.
        </p>
        <Link to="/projects" className="mt-6 inline-block">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Button>
        </Link>
      </div>
    )
  }

  const progress = project.taskCount
    ? Math.round((project.completedTaskCount / project.taskCount) * 100)
    : 0

  return (
    <div className="space-y-6">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm text-slate-600 transition-colors hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to projects
      </Link>

      <Card>
        <CardContent className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[11px] font-medium uppercase tracking-wide text-slate-600">
                {project.projectKey}
              </span>
              <ProjectStatusBadge status={project.status} />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              {project.name}
            </h1>

            {project.description && (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">
                {project.description}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Avatar
                  name={project.owner.fullName}
                  src={project.owner.profilePictureUrl}
                  size="sm"
                  className="h-6 w-6 text-[10px]"
                />
                <span>{project.owner.fullName}</span>
              </div>

              {project.startDate && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>
                    {format(new Date(project.startDate), 'MMM d, yyyy')}
                    {project.endDate &&
                      ` – ${format(new Date(project.endDate), 'MMM d, yyyy')}`}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-1.5">
                <CheckCircle2
                  className="h-4 w-4 text-emerald-500"
                  aria-hidden="true"
                />
                <span>
                  <span className="font-medium text-slate-900">
                    {project.completedTaskCount}/{project.taskCount}
                  </span>{' '}
                  tasks done
                </span>
              </div>
            </div>

            <div className="mt-4 max-w-md">
              <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
                <span>Progress</span>
                <span className="font-medium text-slate-700 tabular-nums">
                  {progress}%
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button onClick={() => setIsTaskModalOpen(true)}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Task
            </Button>
            <Button variant="outline" onClick={() => setIsEditModalOpen(true)}>
              <Pencil className="h-4 w-4" aria-hidden="true" />
              Edit
            </Button>
            <Button
              variant="outline"
              onClick={handleDelete}
              isLoading={deleteMutation.isPending}
              className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
              aria-label="Delete project"
              title="Delete project"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <div>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Tasks</h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Drag a card between columns to update its status, or open it for details.
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 tabular-nums">
            {tasks?.length ?? 0} tasks
          </span>
        </div>

        {tasksLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, index) => (
              <div
                key={index}
                className="min-h-[300px] animate-pulse rounded-xl bg-slate-100 p-4"
              >
                <div className="mb-4 h-5 w-24 rounded bg-slate-200" />
                <div className="space-y-2">
                  {[...Array(2)].map((_, cardIndex) => (
                    <div key={cardIndex} className="h-24 rounded-lg bg-white" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <KanbanBoard
            projectId={id!}
            tasks={tasks || []}
            onTaskClick={(task) => setSelectedTask(task)}
          />
        )}
      </div>

      <TaskDetailsModal
        key={selectedTask?.id}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        task={selectedTask}
        projectId={id!}
      />

      <UpdateProjectModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        project={project}
      />

      <CreateTaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        projectId={id!}
      />
    </div>
  )
}
