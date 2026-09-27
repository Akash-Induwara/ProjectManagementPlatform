import type { User } from './auth.types'

export interface ProjectTask {
  id: string
  title: string
  description: string | null
  status: 'Todo' | 'InProgress' | 'Review' | 'Done'
  priority: 'Low' | 'Medium' | 'High' | 'Critical'
  dueDate: string | null
  storyPoints: number | null
  projectId: string
  projectName: string
  assignee: User | null
  createdBy: User
  createdAt: string
  updatedAt: string | null
}

export interface CreateTaskRequest {
  title: string
  description?: string
  priority?: string
  dueDate?: string
  storyPoints?: number
  projectId: string
  assigneeId?: string
}

export interface UpdateTaskRequest {
  title?: string
  description?: string
  status?: string
  priority?: string
  dueDate?: string
  storyPoints?: number
  assigneeId?: string
}

export interface UpdateTaskStatusRequest {
  status: string
}