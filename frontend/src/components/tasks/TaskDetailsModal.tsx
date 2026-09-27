import { useState } from 'react'
import { Trash2, Save } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button, Input } from '@/components/ui'
import { Avatar } from '@/components/ui/Avatar'
import { TaskPriorityBadge } from '@/components/ui/Badge'
import { useUpdateTask, useDeleteTask } from '@/hooks/useTasks'
import { useUsers } from '@/hooks/useUsers'
import type { ProjectTask } from '@/types'

interface TaskDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  task: ProjectTask | null
  projectId: string
}

export function TaskDetailsModal({
  isOpen,
  onClose,
  task,
  projectId,
}: TaskDetailsModalProps) {
  const [isEditing, setIsEditing] = useState(false)

  const [formData, setFormData] = useState<{
    title: string
    description: string
    priority: 'Low' | 'Medium' | 'High' | 'Critical'
    dueDate: string
    storyPoints: string
    assigneeId: string
  }>({
    title: task?.title ?? '',
    description: task?.description ?? '',
    priority: task?.priority ?? 'Medium',
    dueDate: task?.dueDate ? task.dueDate.split('T')[0] : '',
    storyPoints: task?.storyPoints?.toString() ?? '',
    assigneeId: task?.assignee?.id ?? '',
  })

  const updateMutation = useUpdateTask(projectId)
  const deleteMutation = useDeleteTask(projectId)
  const { data: users } = useUsers()

  if (!task) return null

  const handleSave = () => {
    updateMutation.mutate(
      {
        id: task.id,
        data: {
          title: formData.title,
          description: formData.description || undefined,
          priority: formData.priority,
          assigneeId: formData.assigneeId || undefined,
          dueDate: formData.dueDate
            ? new Date(formData.dueDate).toISOString()
            : undefined,
          storyPoints: formData.storyPoints
            ? parseInt(formData.storyPoints)
            : undefined,
            
        },
      },
      {
        onSuccess: () => {
          setIsEditing(false)
          onClose()
        },
      }
    )
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteMutation.mutate(task.id, {
        onSuccess: () => onClose(),
      })
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Task' : 'Task Details'}
      size="lg"
    >
      <div className="space-y-4">
        {isEditing ? (
          // Edit Mode
          <>
            <Input
              id="edit-title"
              label="Title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Description
              </label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Assignee Dropdown */}
            <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Assign To
            </label>
            <select
                value={formData.assigneeId}
                onChange={(e) =>
                setFormData({ ...formData, assigneeId: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <option value="">Unassigned</option>
                {users?.map((user) => (
                <option key={user.id} value={user.id}>
                    {user.fullName} ({user.role})
                </option>
                ))}
            </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      priority: e.target.value as typeof formData.priority,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

              <Input
                id="edit-sp"
                type="number"
                label="Story Points"
                value={formData.storyPoints}
                onChange={(e) =>
                  setFormData({ ...formData, storyPoints: e.target.value })
                }
              />
            </div>

            <Input
              id="edit-due"
              type="date"
              label="Due Date"
              value={formData.dueDate}
              onChange={(e) =>
                setFormData({ ...formData, dueDate: e.target.value })
              }
            />

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                isLoading={updateMutation.isPending}
              >
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </>
        ) : (
          // View Mode
          <>
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TaskPriorityBadge priority={task.priority} />
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                  {task.status === 'Todo' && 'To Do'}
                  {task.status === 'InProgress' && 'In Progress'}
                  {task.status === 'Review' && 'In Review'}
                  {task.status === 'Done' && 'Done'}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900">
                {task.title}
              </h2>
            </div>

            {/* Description */}
            {task.description && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-1">
                  Description
                </h4>
                <p className="text-sm text-gray-600 whitespace-pre-wrap">
                  {task.description}
                </p>
              </div>
            )}

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
              <div>
                <p className="text-xs text-gray-500 mb-1">Project</p>
                <p className="text-sm font-medium text-gray-900">
                  {task.projectName}
                </p>
              </div>

              {task.storyPoints && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Story Points</p>
                  <p className="text-sm font-medium text-gray-900">
                    {task.storyPoints}
                  </p>
                </div>
              )}

              {task.dueDate && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Due Date</p>
                  <p className="text-sm font-medium text-gray-900">
                    {new Date(task.dueDate).toLocaleDateString()}
                  </p>
                </div>
              )}

              {task.assignee && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Assignee</p>
                  <div className="flex items-center gap-2">
                    <Avatar
                      name={task.assignee.fullName}
                      src={task.assignee.profilePictureUrl}
                      size="sm"
                      className="h-6 w-6 text-[10px]"
                    />
                    <p className="text-sm font-medium text-gray-900">
                      {task.assignee.fullName}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Created info */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                Created by {task.createdBy.fullName} on{' '}
                {new Date(task.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* Actions */}
            <div className="flex justify-between gap-3 pt-4 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={handleDelete}
                isLoading={deleteMutation.isPending}
                className="text-red-600 hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
              <Button onClick={() => setIsEditing(true)}>Edit Task</Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}