import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Plus,
  Calendar,
  MoreVertical,
  Trash2,
} from 'lucide-react'
import { format } from 'date-fns'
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
        'Are you sure you want to delete this project? This action cannot be undone.'
      )
    ) {
      deleteMutation.mutate(id!, {
        onSuccess: () => navigate('/projects'),
      })
    }
  }

  if (projectLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/4" />
        <div className="h-32 bg-gray-200 rounded" />
        <div className="h-96 bg-gray-200 rounded" />
      </div>
    )
  }

  if (!project) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Project not found</p>
        <Link to="/projects" className="text-blue-600 hover:underline mt-2 inline-block">
          Back to projects
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to projects
      </Link>

      {/* Project Header */}
      <Card>
        <CardContent>
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {project.projectKey}
                </span>
                <ProjectStatusBadge status={project.status} />
              </div>

              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {project.name}
              </h1>

              {project.description && (
                <p className="text-gray-600 mb-4">{project.description}</p>
              )}

              {/* Meta info */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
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
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span>
                      {format(new Date(project.startDate), 'MMM d, yyyy')}
                      {project.endDate &&
                        ` - ${format(new Date(project.endDate), 'MMM d, yyyy')}`}
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-1.5">
                  <span className="font-medium text-gray-900">
                    {project.completedTaskCount}/{project.taskCount}
                  </span>
                  <span>tasks completed</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button onClick={() => setIsTaskModalOpen(true)}>
                <Plus className="h-4 w-4" />
                Add Task
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsEditModalOpen(true)}
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={handleDelete}
                isLoading={deleteMutation.isPending}
                className="text-red-600 hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Kanban Board */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Tasks</h2>
        {tasksLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-lg p-4 animate-pulse min-h-[300px]"
              >
                <div className="h-5 bg-gray-200 rounded w-24 mb-4" />
                <div className="space-y-2">
                  {[...Array(2)].map((_, j) => (
                    <div key={j} className="h-24 bg-gray-200 rounded" />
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

      {/* Task Details Modal */}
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

      {/* Create Task Modal */}
      <CreateTaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        projectId={id!}
      />
    </div>

    
  )
}