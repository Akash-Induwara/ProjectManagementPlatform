import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import {
  AlertCircle,
  CheckSquare,
  FolderKanban,
  Plus,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { useDashboardStats } from '@/hooks/useDashboard'
import { useMyTasks } from '@/hooks/useTasks'
import {
  DashboardSkeleton,
  PriorityChart,
  RecentActivity,
  StatCard,
  TaskDistributionChart,
  UpcomingDeadlines,
  WorkflowOverview,
} from '@/components/dashboard'
import { CreateProjectModal } from '@/components/projects/CreateProjectModal'
import { TaskDetailsModal } from '@/components/tasks/TaskDetailsModal'
import type { ProjectTask } from '@/types'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export function DashboardPage() {
  const { user } = useAuth()
  const { data, isLoading, error, refetch } = useDashboardStats()
  const { data: myTasks } = useMyTasks()
  const navigate = useNavigate()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<ProjectTask | null>(null)

  const heading = `${getGreeting()}, ${user?.firstName ?? 'there'}`

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm text-slate-500">
            {format(new Date(), 'EEEE, MMMM d')}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            {heading}
          </h1>
          <p className="mt-1 text-sm text-slate-500">Loading your dashboard…</p>
        </div>
        <DashboardSkeleton />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          {heading}
        </h1>
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-6">
          <p className="font-medium text-rose-800">
            We could not load your dashboard
          </p>
          <p className="mt-1 text-sm text-rose-700">
            Check that the API is running, then try again.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4 border-rose-300 bg-white text-rose-800 hover:bg-rose-100"
            onClick={() => refetch()}
          >
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {format(new Date(), 'EEEE, MMMM d')}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            {heading}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here is what needs your attention today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => navigate('/projects')}>
            View Projects
          </Button>
          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            New Project
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard
          title="Total Projects"
          value={data.totalProjects}
          icon={FolderKanban}
          color="blue"
          subtitle={`${data.activeProjects} active · ${data.completedProjects} completed`}
        />
        <StatCard
          title="Total Tasks"
          value={data.totalTasks}
          icon={CheckSquare}
          color="purple"
          subtitle={`${data.doneTasks} completed`}
        />
        <StatCard
          title="Assigned to Me"
          value={data.myAssignedTasks}
          icon={User}
          color="green"
          subtitle="Open and in progress"
        />
        <StatCard
          title="Overdue"
          value={data.overdueTasks}
          icon={AlertCircle}
          color={data.overdueTasks > 0 ? 'red' : 'gray'}
          subtitle={
            data.overdueTasks > 0
              ? 'Needs attention today'
              : 'Everything is on track'
          }
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <WorkflowOverview
          counts={{
            todo: data.todoTasks,
            inProgress: data.inProgressTasks,
            review: data.reviewTasks,
            done: data.doneTasks,
          }}
          overdue={data.overdueTasks}
          onOpenTasks={() => navigate('/tasks')}
        />

        <UpcomingDeadlines
          tasks={myTasks ?? []}
          onTaskClick={setSelectedTask}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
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

      <RecentActivity activities={data.recentActivity} />

      <CreateProjectModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />

      <TaskDetailsModal
        key={selectedTask?.id}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        task={selectedTask}
        projectId={selectedTask?.projectId ?? ''}
      />
    </div>
  )
}
