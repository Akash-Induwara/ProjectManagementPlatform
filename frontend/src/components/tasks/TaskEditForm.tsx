import { useState, type FormEvent } from 'react'
import { Save } from 'lucide-react'
import { Button, Input, Select, Textarea } from '@/components/ui'
import type { ProjectTask, User } from '@/types'

export interface TaskFormValues {
  title: string
  description: string
  status: ProjectTask['status']
  priority: ProjectTask['priority']
  dueDate: string
  storyPoints: string
  assigneeId: string
}

const STATUS_OPTIONS: { value: ProjectTask['status']; label: string }[] = [
  { value: 'Todo', label: 'To Do' },
  { value: 'InProgress', label: 'In Progress' },
  { value: 'Review', label: 'In Review' },
  { value: 'Done', label: 'Done' },
]

interface TaskEditFormProps {
  task: ProjectTask
  users: User[] | undefined
  isSaving: boolean
  onCancel: () => void
  onSave: (values: TaskFormValues) => void
}

export function TaskEditForm({
  task,
  users,
  isSaving,
  onCancel,
  onSave,
}: TaskEditFormProps) {
  const [values, setValues] = useState<TaskFormValues>({
    title: task.title,
    description: task.description ?? '',
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
    storyPoints: task.storyPoints?.toString() ?? '',
    assigneeId: task.assignee?.id ?? '',
  })

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSave(values)
  }

  const update = <Key extends keyof TaskFormValues>(
    key: Key,
    value: TaskFormValues[Key]
  ) => setValues((current) => ({ ...current, [key]: value }))

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        id="edit-title"
        label="Title"
        value={values.title}
        onChange={(event) => update('title', event.target.value)}
      />

      <Textarea
        id="edit-description"
        label="Description"
        value={values.description}
        onChange={(event) => update('description', event.target.value)}
      />

      <Select
        id="edit-assignee"
        label="Assignee"
        value={values.assigneeId}
        onChange={(event) => update('assigneeId', event.target.value)}
      >
        <option value="">Unassigned</option>
        {users?.map((user) => (
          <option key={user.id} value={user.id}>
            {user.fullName} ({user.role})
          </option>
        ))}
      </Select>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          id="edit-status"
          label="Status"
          value={values.status}
          onChange={(event) =>
            update('status', event.target.value as ProjectTask['status'])
          }
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>

        <Select
          id="edit-priority"
          label="Priority"
          value={values.priority}
          onChange={(event) =>
            update('priority', event.target.value as ProjectTask['priority'])
          }
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </Select>

        <Input
          id="edit-sp"
          type="number"
          min={0}
          max={100}
          label="Story points"
          value={values.storyPoints}
          onChange={(event) => update('storyPoints', event.target.value)}
        />

        <Input
          id="edit-due"
          type="date"
          label="Due date"
          value={values.dueDate}
          onChange={(event) => update('dueDate', event.target.value)}
        />
      </div>

      <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSaving}>
          <Save className="h-4 w-4" aria-hidden="true" />
          Save Changes
        </Button>
      </div>
    </form>
  )
}
