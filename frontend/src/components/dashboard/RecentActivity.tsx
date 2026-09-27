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
          <h3 className="font-semibold text-gray-900">Recent Activity</h3>
        </CardHeader>
        <CardContent>
          <div className="py-8 flex flex-col items-center justify-center text-center">
            <Activity className="h-10 w-10 text-gray-300 mb-2" />
            <p className="text-sm text-gray-500">No recent activity</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-gray-900">Recent Activity</h3>
        <p className="text-sm text-gray-500 mt-1">
          Latest updates across your projects
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start gap-3">
              <div
                className={cn(
                  'h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0',
                  activity.type === 'Project'
                    ? 'bg-purple-50 text-purple-600'
                    : 'bg-blue-50 text-blue-600'
                )}
              >
                {activity.type === 'Project' ? (
                  <FolderKanban className="h-4 w-4" />
                ) : (
                  <CheckSquare className="h-4 w-4" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">{activity.action}</span>{' '}
                  <span className="text-gray-600">
                    {activity.type.toLowerCase()}
                  </span>{' '}
                  <span className="font-medium text-gray-900">
                    "{activity.title}"
                  </span>
                </p>
                <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                  {activity.userName && (
                    <>
                      <span>by {activity.userName}</span>
                      <span>•</span>
                    </>
                  )}
                  <span>
                    {formatDistanceToNow(new Date(activity.timestamp), {
                      addSuffix: true,
                    })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}