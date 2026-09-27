import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Modal } from '@/components/ui/Modal'
import { Button, Input } from '@/components/ui'
import { useCreateTask } from '@/hooks/useTasks'
import { useUsers } from '@/hooks/useUsers'

const taskSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(200),
  description: z.string().max(1000).optional(),
  priority: z.enum(['Low', 'Medium', 'High', 'Critical']),
  dueDate: z.string().optional(),
  storyPoints: z.coerce.number().min(0).max(100).optional(),
  assigneeId: z.string().optional(),
})

type TaskFormData = {
  title: string
  description?: string
  priority: 'Low' | 'Medium' | 'High' | 'Critical'
  dueDate?: string
  storyPoints?: number
  assigneeId?: string
}

interface CreateTaskModalProps {
  isOpen: boolean
  onClose: () => void
  projectId: string
}

export function CreateTaskModal({
  isOpen,
  onClose,
  projectId,
}: CreateTaskModalProps) {
  const createMutation = useCreateTask(projectId)
  const { data: users, isLoading: usersLoading } = useUsers()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>({
    // zod v4 types z.coerce.number() input as unknown, which doesn't match the
    // form shape expected by @hookform/resolvers v5 — runtime behavior is unchanged
    resolver: zodResolver(taskSchema) as unknown as Resolver<TaskFormData>,
    defaultValues: {
      title: '',
      description: '',
      priority: 'Medium',
      dueDate: '',
      storyPoints: undefined,
      assigneeId: '',
    },
  })

  const onSubmit = (data: TaskFormData) => {
    createMutation.mutate(
      {
        title: data.title,
        description: data.description || undefined,
        priority: data.priority,
        dueDate: data.dueDate
          ? new Date(data.dueDate).toISOString()
          : undefined,
        storyPoints: data.storyPoints || undefined,
        projectId,
        assigneeId: data.assigneeId || undefined,
      },
      {
        onSuccess: () => {
          reset()
          onClose()
        },
      }
    )
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create New Task"
      description="Add a task to this project"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          id="title"
          label="Task Title"
          placeholder="e.g., Design homepage mockup"
          error={errors.title?.message}
          {...register('title')}
        />

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Description (optional)
          </label>
          <textarea
            id="description"
            rows={3}
            placeholder="Add more details..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            {...register('description')}
          />
        </div>

        {/* Assignee Dropdown */}
        <div>
          <label
            htmlFor="assigneeId"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Assign To (optional)
          </label>
          <select
            id="assigneeId"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={usersLoading}
            {...register('assigneeId')}
          >
            <option value="">Unassigned</option>
            {users?.map((user) => (
              <option key={user.id} value={user.id}>
                {user.fullName} ({user.role})
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-gray-500">
            Leave empty to keep it unassigned
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="priority"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Priority
            </label>
            <select
              id="priority"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              {...register('priority')}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          <Input
            id="storyPoints"
            type="number"
            label="Story Points"
            placeholder="e.g., 5"
            error={errors.storyPoints?.message}
            {...register('storyPoints')}
          />
        </div>

        <Input
          id="dueDate"
          type="date"
          label="Due Date (optional)"
          {...register('dueDate')}
        />

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={createMutation.isPending}>
            Create Task
          </Button>
        </div>
      </form>
    </Modal>
  )
}