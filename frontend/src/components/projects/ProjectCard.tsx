import { Link } from 'react-router-dom'
import { Calendar, CheckSquare, ArrowRight } from 'lucide-react'
import { format } from 'date-fns'
import { Card, CardContent } from '@/components/ui'
import { ProjectStatusBadge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const progress =
    project.taskCount > 0
      ? Math.round((project.completedTaskCount / project.taskCount) * 100)
      : 0

  return (
    <Link to={`/projects/${project.id}`}>
      <Card className="h-full hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group">
        <CardContent>
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono text-gray-500">
                  {project.projectKey}
                </span>
                <ProjectStatusBadge status={project.status} />
              </div>
              <h3 className="font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                {project.name}
              </h3>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 line-clamp-2 mb-4 min-h-[40px]">
            {project.description || 'No description'}
          </p>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
              <span>Progress</span>
              <span className="font-medium">
                {project.completedTaskCount}/{project.taskCount} tasks
              </span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <div className="flex items-center gap-1.5">
                <CheckSquare className="h-3.5 w-3.5" />
                <span>{project.taskCount}</span>
              </div>
              {project.endDate && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{format(new Date(project.endDate), 'MMM d')}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Avatar
                name={project.owner.fullName}
                src={project.owner.profilePictureUrl}
                size="sm"
                className="h-6 w-6 text-[10px]"
              />
              <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}