import { axiosClient } from '@/lib/axios'
import type {
  ProjectTask,
  CreateTaskRequest,
  UpdateTaskRequest,
  UpdateTaskStatusRequest,
} from '@/types'

export const taskService = {
  async getByProject(projectId: string): Promise<ProjectTask[]> {
    const response = await axiosClient.get<ProjectTask[]>(
      `/Tasks/project/${projectId}`
    )
    return response.data
  },

  async getById(id: string): Promise<ProjectTask> {
    const response = await axiosClient.get<ProjectTask>(`/Tasks/${id}`)
    return response.data
  },

  async getMyTasks(): Promise<ProjectTask[]> {
    const response = await axiosClient.get<ProjectTask[]>('/Tasks/my-tasks')
    return response.data
  },

  async create(data: CreateTaskRequest): Promise<ProjectTask> {
    const response = await axiosClient.post<ProjectTask>('/Tasks', data)
    return response.data
  },

  async update(id: string, data: UpdateTaskRequest): Promise<ProjectTask> {
    const response = await axiosClient.put<ProjectTask>(`/Tasks/${id}`, data)
    return response.data
  },

  async updateStatus(
    id: string,
    data: UpdateTaskStatusRequest
  ): Promise<ProjectTask> {
    const response = await axiosClient.patch<ProjectTask>(
      `/Tasks/${id}/status`,
      data
    )
    return response.data
  },

  async delete(id: string): Promise<void> {
    await axiosClient.delete(`/Tasks/${id}`)
  },
}