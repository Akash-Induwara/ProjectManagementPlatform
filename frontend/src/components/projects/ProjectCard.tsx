import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { ArrowRight, Calendar, CheckSquare } from 'lucide-react'
import { Card, CardContent } from '@/components/ui'
import { ProjectStatusBadge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const progress = project.taskCount
    ? Math.round((project.completedTaskCount / project.taskCount) * 100)
    : 0
  const endDate = project.endDate ? new Date(project.endDate) : null

  return (
    <Link to={`/projects/${project.id}`} className="group block h-full">
      <Card className="h-full transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md">
        <CardContent className="flex h-full flex-col">
          <div className="mb-3 flex items-center gap-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-slate-500">
              {project.projectKey}
            </span>
            <ProjectStatusBadge status={project.status} />
          </div>

          <h3 className="font-semibold text-slate-900 transition-colors group-hover:text-blue-700">
            {project.name}
          </h3>

          <p className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm text-slate-500">
            {project.description || 'No description yet.'}
          </p>

          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-slate-500">Progress</span>
              <span className="font-medium text-slate-700 tabular-nums">
                {progress}%
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-600 transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                {project.completedTaskCount}/{project.taskCount}
              </span>
              {endDate && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {format(endDate, 'MMM d, yyyy')}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span title={`Owner: ${project.owner.fullName}`}>
                <span className="sr-only">Owner: {project.owner.fullName}</span>
                <Avatar
                  name={project.owner.fullName}
                  src={project.owner.profilePictureUrl}
                  size="sm"
                  className="h-6 w-6 text-[10px]"
                />
              </span>
              <ArrowRight
                className="h-4 w-4 text-slate-400 transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-blue-600"
                aria-hidden="true"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
