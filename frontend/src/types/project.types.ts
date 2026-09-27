export interface Project {
  id: string
  name: string
  description: string | null
  status: 'Active' | 'OnHold' | 'Completed' | 'Archived'
  startDate: string | null
  endDate: string | null
  projectKey: string
  owner: User
  taskCount: number
  completedTaskCount: number
  createdAt: string
  updatedAt: string | null
}

export interface CreateProjectRequest {
  name: string
  description?: string
  startDate?: string
  endDate?: string
  teamMemberIds?: string[]
}

export interface UpdateProjectRequest {
  name?: string
  description?: string
  status?: string
  startDate?: string
  endDate?: string
  teamMemberIds?: string[]
}

// Re-import User
import type { User } from './auth.types'