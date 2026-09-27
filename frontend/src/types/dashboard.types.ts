export interface DashboardStats {
  totalProjects: number
  activeProjects: number
  completedProjects: number
  totalTasks: number
  todoTasks: number
  inProgressTasks: number
  reviewTasks: number
  doneTasks: number
  overdueTasks: number
  myAssignedTasks: number
  recentActivity: RecentActivity[]
  tasksByPriority: TaskByPriority[]
}

export interface RecentActivity {
  type: string
  action: string
  title: string
  userName: string | null
  timestamp: string
}

export interface TaskByPriority {
  priority: string
  count: number
}