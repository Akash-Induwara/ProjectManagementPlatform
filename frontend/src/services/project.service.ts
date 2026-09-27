import { axiosClient } from '@/lib/axios'
import type {
  Project,
  CreateProjectRequest,
  UpdateProjectRequest,
} from '@/types'

export const projectService = {
  async getAll(): Promise<Project[]> {
    const response = await axiosClient.get<Project[]>('/Projects')
    return response.data
  },

  async getById(id: string): Promise<Project> {
    const response = await axiosClient.get<Project>(`/Projects/${id}`)
    return response.data
  },

  async getMyProjects(): Promise<Project[]> {
    const response = await axiosClient.get<Project[]>('/Projects/my-projects')
    return response.data
  },

  async create(data: CreateProjectRequest): Promise<Project> {
    const response = await axiosClient.post<Project>('/Projects', data)
    return response.data
  },

  async update(id: string, data: UpdateProjectRequest): Promise<Project> {
    const response = await axiosClient.put<Project>(`/Projects/${id}`, data)
    return response.data
  },

  async delete(id: string): Promise<void> {
    await axiosClient.delete(`/Projects/${id}`)
  },
}