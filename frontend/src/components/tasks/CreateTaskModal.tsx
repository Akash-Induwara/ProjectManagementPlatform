import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Modal } from '@/components/ui/Modal'
import { Button, Input, Select, Textarea } from '@/components/ui'
import { useCreateTask } from '@/hooks/useTasks'
import { useUsers } from '@/hooks/useUsers'

const taskSchema = z.object({
  title: z.string().min(3, 'Use at least 3 characters').max(200),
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
    // zod v4 types z.coerce.number() input as unknown, which does not match the
    // form shape expected by @hookform/resolvers v5. Runtime behaviour is unchanged.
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
        dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : undefined,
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
      title="Create Task"
      description="Add a task to this project."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          id="title"
          label="Task title"
          placeholder="e.g. Design the pricing page"
          error={errors.title?.message}
          {...register('title')}
        />

        <Textarea
          id="description"
          label="Description"
          placeholder="Add context, acceptance criteria or links…"
          error={errors.description?.message}
          {...register('description')}
        />

        <Select
          id="assigneeId"
          label="Assignee"
          disabled={usersLoading}
          {...register('assigneeId')}
        >
          <option value="">Unassigned</option>
          {users?.map((user) => (
            <option key={user.id} value={user.id}>
              {user.fullName} ({user.role})
            </option>
          ))}
        </Select>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select id="priority" label="Priority" {...register('priority')}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </Select>

          <Input
            id="storyPoints"
            type="number"
            min={0}
            max={100}
            label="Story points"
            placeholder="e.g. 5"
            error={errors.storyPoints?.message}
            {...register('storyPoints')}
          />
        </div>

        <Input
          id="dueDate"
          type="date"
          label="Due date"
          error={errors.dueDate?.message}
          {...register('dueDate')}
        />

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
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
