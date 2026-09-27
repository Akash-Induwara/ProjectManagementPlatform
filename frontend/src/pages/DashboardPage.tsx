import {
  FolderKanban,
  CheckSquare,
  AlertCircle,
  Circle,
  PlayCircle,
  Eye,
  CheckCircle2,
  User,
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useDashboardStats } from '@/hooks/useDashboard'
import {
  StatCard,
  TaskDistributionChart,
  PriorityChart,
  RecentActivity,
  DashboardSkeleton,
} from '@/components/dashboard'

export function DashboardPage() {
  const { user } = useAuth()
  const { data, isLoading, error } = useDashboardStats()

  if (isLoading) {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {user?.firstName}! 👋
          </h1>
          <p className="text-gray-600 mt-1">
            Loading your dashboard...
          </p>
        </div>
        <DashboardSkeleton />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {user?.firstName}! 👋
          </h1>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-red-700">
          <p className="font-medium">Failed to load dashboard data</p>
          <p className="text-sm mt-1">Please try refreshing the page.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.firstName}! 👋
        </h1>
        <p className="text-gray-600 mt-1">
          Here's what's happening with your projects today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Projects"
          value={data.totalProjects}
          icon={FolderKanban}
          color="blue"
          subtitle={`${data.activeProjects} active`}
        />
        <StatCard
          title="Total Tasks"
          value={data.totalTasks}
          icon={CheckSquare}
          color="purple"
          subtitle={`${data.doneTasks} completed`}
        />
        <StatCard
          title="My Tasks"
          value={data.myAssignedTasks}
          icon={User}
          color="green"
          subtitle="Assigned to me"
        />
        <StatCard
          title="Overdue"
          value={data.overdueTasks}
          icon={AlertCircle}
          color={data.overdueTasks > 0 ? 'red' : 'gray'}
          subtitle={data.overdueTasks > 0 ? 'Needs attention' : 'All on track'}
        />
      </div>

      {/* Task Status Mini Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center">
            <Circle className="h-5 w-5 text-gray-500" />
          </div>
          <div>
            <p className="text-xs text-gray-500">To Do</p>
            <p className="text-xl font-bold text-gray-900">{data.todoTasks}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <PlayCircle className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">In Progress</p>
            <p className="text-xl font-bold text-gray-900">
              {data.inProgressTasks}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-yellow-50 flex items-center justify-center">
            <Eye className="h-5 w-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">In Review</p>
            <p className="text-xl font-bold text-gray-900">
              {data.reviewTasks}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-green-50 flex items-center justify-center">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Done</p>
            <p className="text-xl font-bold text-gray-900">{data.doneTasks}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TaskDistributionChart
          data={{
            todo: data.todoTasks,
            inProgress: data.inProgressTasks,
            review: data.reviewTasks,
            done: data.doneTasks,
          }}
        />
        <PriorityChart data={data.tasksByPriority} />
      </div>

      {/* Recent Activity */}
      <RecentActivity activities={data.recentActivity} />
    </div>
  )
}