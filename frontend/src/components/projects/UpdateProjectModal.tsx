import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Modal } from '@/components/ui/Modal'
import { Button, Input, Select, Textarea } from '@/components/ui'
import { useUpdateProject } from '@/hooks/useProjects'
import type { Project } from '@/types'

const projectSchema = z.object({
  name: z.string().min(3, 'Use at least 3 characters').max(100),
  description: z.string().max(500).optional(),
  status: z.enum(['Active', 'OnHold', 'Completed', 'Archived']),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
})

type ProjectFormData = z.infer<typeof projectSchema>

interface UpdateProjectModalProps {
  isOpen: boolean
  onClose: () => void
  project: Project | null
}

export function UpdateProjectModal({
  isOpen,
  onClose,
  project,
}: UpdateProjectModalProps) {
  const updateMutation = useUpdateProject()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
  })

  useEffect(() => {
    if (project && isOpen) {
      reset({
        name: project.name,
        description: project.description || '',
        status: project.status,
        startDate: project.startDate ? project.startDate.split('T')[0] : '',
        endDate: project.endDate ? project.endDate.split('T')[0] : '',
      })
    }
  }, [project, isOpen, reset])

  const onSubmit = (data: ProjectFormData) => {
    if (!project) return

    updateMutation.mutate(
      {
        id: project.id,
        data: {
          name: data.name,
          description: data.description || undefined,
          status: data.status,
          startDate: data.startDate
            ? new Date(data.startDate).toISOString()
            : undefined,
          endDate: data.endDate
            ? new Date(data.endDate).toISOString()
            : undefined,
        },
      },
      {
        onSuccess: () => onClose(),
      }
    )
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Project"
      description="Update the project details and status."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          id="edit-name"
          label="Project name"
          error={errors.name?.message}
          {...register('name')}
        />

        <Textarea
          id="edit-description"
          label="Description"
          error={errors.description?.message}
          {...register('description')}
        />

        <Select id="edit-status" label="Status" {...register('status')}>
          <option value="Active">Active</option>
          <option value="OnHold">On Hold</option>
          <option value="Completed">Completed</option>
          <option value="Archived">Archived</option>
        </Select>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            id="edit-start"
            type="date"
            label="Start date"
            error={errors.startDate?.message}
            {...register('startDate')}
          />
          <Input
            id="edit-end"
            type="date"
            label="End date"
            error={errors.endDate?.message}
            {...register('endDate')}
          />
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={updateMutation.isPending}>
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  )
}
