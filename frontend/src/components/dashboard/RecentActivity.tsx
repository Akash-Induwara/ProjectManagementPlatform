import { formatDistanceToNow } from 'date-fns'
import { FolderKanban, CheckSquare, Activity } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui'
import { cn } from '@/lib/utils'
import type { RecentActivity as RecentActivityType } from '@/types'

interface RecentActivityProps {
  activities: RecentActivityType[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  if (activities.length === 0) {
    return (
      <Card>
        <CardHeader>
          <h3 className="font-semibold text-slate-900">Recent Activity</h3>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Activity className="h-9 w-9 text-slate-300" aria-hidden="true" />
            <p className="mt-2 text-sm text-slate-500">No recent activity</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-slate-900">Recent Activity</h3>
        <p className="mt-0.5 text-sm text-slate-500">
          Latest updates across your projects
        </p>
      </CardHeader>
      <CardContent>
        <ol className="space-y-4">
          {activities.map((activity) => (
            <li key={`${activity.type}-${activity.title}-${activity.timestamp}`} className="flex items-start gap-3">
              <span
                className={cn(
                  'grid h-9 w-9 shrink-0 place-items-center rounded-lg',
                  activity.type === 'Project'
                    ? 'bg-blue-50 text-blue-600'
                    : 'bg-emerald-50 text-emerald-600'
                )}
              >
                {activity.type === 'Project' ? (
                  <FolderKanban className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <CheckSquare className="h-4 w-4" aria-hidden="true" />
                )}
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-sm text-slate-600">
                  <span className="font-medium text-slate-900">
                    {activity.action}
                  </span>{' '}
                  {activity.type.toLowerCase()}{' '}
                  <span className="font-medium text-slate-900">
                    “{activity.title}”
                  </span>
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  {activity.userName && (
                    <>
                      <span>by {activity.userName}</span>
                      <span aria-hidden="true">·</span>
                    </>
                  )}
                  <span>
                    {formatDistanceToNow(new Date(activity.timestamp), {
                      addSuffix: true,
                    })}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}
