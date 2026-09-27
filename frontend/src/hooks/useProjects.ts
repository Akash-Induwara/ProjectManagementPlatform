import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { projectService } from '@/services'
import type { CreateProjectRequest, UpdateProjectRequest } from '@/types'
import axios from 'axios'

export const projectKeys = {
  all: ['projects'] as const,
  lists: () => [...projectKeys.all, 'list'] as const,
  list: (filters: string) => [...projectKeys.lists(), { filters }] as const,
  details: () => [...projectKeys.all, 'detail'] as const,
  detail: (id: string) => [...projectKeys.details(), id] as const,
  myProjects: () => [...projectKeys.all, 'my-projects'] as const,
}

// Queries
export function useProjects() {
  return useQuery({
    queryKey: projectKeys.lists(),
    queryFn: () => projectService.getAll(),
  })
}

export function useMyProjects() {
  return useQuery({
    queryKey: projectKeys.myProjects(),
    queryFn: () => projectService.getMyProjects(),
  })
}

export function useProject(id: string) {
  return useQuery({
    queryKey: projectKeys.detail(id),
    queryFn: () => projectService.getById(id),
    enabled: !!id,
  })
}

// Mutations
export function useCreateProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateProjectRequest) => projectService.create(data),
    onSuccess: (newProject) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() })
      queryClient.invalidateQueries({ queryKey: projectKeys.myProjects() })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
      toast.success(`Project "${newProject.name}" created!`)
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || 'Failed to create project'
        )
      }
    },
  })
}

export function useUpdateProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: UpdateProjectRequest
    }) => projectService.update(id, data),
    onSuccess: (updatedProject) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() })
      queryClient.invalidateQueries({ queryKey: projectKeys.myProjects() })
      queryClient.invalidateQueries({
        queryKey: projectKeys.detail(updatedProject.id),
      })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
      toast.success('Project updated!')
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || 'Failed to update project'
        )
      }
    },
  })
}

export function useDeleteProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => projectService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() })
      queryClient.invalidateQueries({ queryKey: projectKeys.myProjects() })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
      toast.success('Project deleted!')
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || 'Failed to delete project'
        )
      }
    },
  })
}