import { useState } from 'react'
import { Modal } from '@/components/ui/Modal'
import { useUpdateTask, useDeleteTask } from '@/hooks/useTasks'
import { useUsers } from '@/hooks/useUsers'
import { TaskDetailsView } from './TaskDetailsView'
import { TaskEditForm, type TaskFormValues } from './TaskEditForm'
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
  const updateMutation = useUpdateTask(projectId)
  const deleteMutation = useDeleteTask(projectId)
  const { data: users } = useUsers()

  if (!task) return null

  const handleSave = (values: TaskFormValues) => {
    updateMutation.mutate(
      {
        id: task.id,
        data: {
          title: values.title,
          description: values.description || undefined,
          status: values.status,
          priority: values.priority,
          assigneeId: values.assigneeId || undefined,
          dueDate: values.dueDate
            ? new Date(values.dueDate).toISOString()
            : undefined,
          storyPoints: values.storyPoints
            ? parseInt(values.storyPoints, 10)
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
    if (confirm('Delete this task? This cannot be undone.')) {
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
      <div className="space-y-5">
        {isEditing ? (
          <TaskEditForm
            task={task}
            users={users}
            isSaving={updateMutation.isPending}
            onCancel={() => setIsEditing(false)}
            onSave={handleSave}
          />
        ) : (
          <TaskDetailsView
            task={task}
            isDeleting={deleteMutation.isPending}
            onDelete={handleDelete}
            onEdit={() => setIsEditing(true)}
          />
        )}
      </div>
    </Modal>
  )
}
