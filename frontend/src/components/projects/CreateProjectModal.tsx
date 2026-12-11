import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Modal } from '@/components/ui/Modal'
import { Button, Input, Textarea } from '@/components/ui'
import { useCreateProject } from '@/hooks/useProjects'

const projectSchema = z.object({
  name: z.string().min(3, 'Use at least 3 characters').max(100),
  description: z.string().max(500).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
})

type ProjectFormData = z.infer<typeof projectSchema>

interface CreateProjectModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CreateProjectModal({
  isOpen,
  onClose,
}: CreateProjectModalProps) {
  const createMutation = useCreateProject()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: '',
      description: '',
      startDate: '',
      endDate: '',
    },
  })

  const onSubmit = (data: ProjectFormData) => {
    createMutation.mutate(
      {
        name: data.name,
        description: data.description || undefined,
        startDate: data.startDate
          ? new Date(data.startDate).toISOString()
          : undefined,
        endDate: data.endDate ? new Date(data.endDate).toISOString() : undefined,
        teamMemberIds: [],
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
      title="Create Project"
      description="Add a project to organise your team's work."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          id="name"
          label="Project name"
          placeholder="e.g. Website Redesign"
          error={errors.name?.message}
          {...register('name')}
        />

        <Textarea
          id="description"
          label="Description"
          placeholder="What is this project about?"
          error={errors.description?.message}
          {...register('description')}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            id="startDate"
            type="date"
            label="Start date"
            error={errors.startDate?.message}
            {...register('startDate')}
          />
          <Input
            id="endDate"
            type="date"
            label="End date"
            error={errors.endDate?.message}
            {...register('endDate')}
          />
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={createMutation.isPending}>
            Create Project
          </Button>
        </div>
      </form>
    </Modal>
  )
}
