import { useState } from 'react'
import { FolderKanban, Plus, Search } from 'lucide-react'
import { Button, Input, Card, CardContent } from '@/components/ui'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { CreateProjectModal } from '@/components/projects/CreateProjectModal'
import { useProjects } from '@/hooks/useProjects'
import { cn } from '@/lib/utils'
import type { Project } from '@/types'

const STATUS_FILTERS = ['All', 'Active', 'OnHold', 'Completed', 'Archived'] as const
type StatusFilter = (typeof STATUS_FILTERS)[number]

const STATUS_LABELS: Record<StatusFilter, string> = {
  All: 'All',
  Active: 'Active',
  OnHold: 'On Hold',
  Completed: 'Completed',
  Archived: 'Archived',
}

const SORT_OPTIONS = [
  { value: 'recent', label: 'Newest first' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'progress', label: 'Progress' },
] as const

export function ProjectsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [status, setStatus] = useState<StatusFilter>('All')
  const [sort, setSort] = useState<(typeof SORT_OPTIONS)[number]['value']>('recent')
  const { data: projects, isLoading, error, refetch } = useProjects()

  const counts = STATUS_FILTERS.reduce(
    (acc, filter) => {
      acc[filter] =
        filter === 'All'
          ? projects?.length ?? 0
          : projects?.filter((project) => project.status === filter).length ?? 0
      return acc
    },
    {} as Record<StatusFilter, number>
  )

  const filteredProjects = (projects ?? [])
    .filter((project) => status === 'All' || project.status === status)
    .filter((project) => {
      const query = searchQuery.trim().toLowerCase()
      if (!query) return true
      return (
        project.name.toLowerCase().includes(query) ||
        project.projectKey.toLowerCase().includes(query) ||
        project.description?.toLowerCase().includes(query)
      )
    })
    .sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'progress') {
        const progress = (project: Project) =>
          project.taskCount ? project.completedTaskCount / project.taskCount : 0
        return progress(b) - progress(a)
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Projects
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {projects?.length ?? 0} projects · {counts.Active} active
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          New Project
        </Button>
      </div>

      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter projects by status"
        >
          {STATUS_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setStatus(filter)}
              aria-pressed={status === filter}
              className={cn(
                'h-8 rounded-full border px-3 text-xs font-medium transition-colors',
                status === filter
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              {STATUS_LABELS[filter]}
              <span
                className={cn(
                  'ml-1.5 tabular-nums',
                  status === filter ? 'text-slate-300' : 'text-slate-400'
                )}
              >
                {counts[filter]}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label="Search projects"
              placeholder="Search projects…"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="pl-9"
            />
          </div>

          <label className="sr-only" htmlFor="project-sort">
            Sort projects
          </label>
          <select
            id="project-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as typeof sort)}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 transition-colors focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/15"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading && (
        <div
          className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
          aria-busy="true"
          aria-label="Loading projects"
        >
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="mb-3 h-4 w-1/4 rounded bg-slate-200" />
              <div className="mb-4 h-6 w-3/4 rounded bg-slate-200" />
              <div className="mb-2 h-4 w-full rounded bg-slate-100" />
              <div className="mb-6 h-4 w-2/3 rounded bg-slate-100" />
              <div className="h-1.5 w-full rounded bg-slate-100" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="font-medium text-rose-700">Failed to load projects</p>
            <p className="mt-1 text-sm text-slate-500">
              Check the API connection and try again.
            </p>
            <Button variant="outline" size="sm" className="mt-4" onClick={() => refetch()}>
              Try Again
            </Button>
          </CardContent>
        </Card>
      )}

      {!isLoading && !error && filteredProjects.length === 0 && (
        <Card>
          <CardContent className="py-16 text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
              <FolderKanban className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">
              {searchQuery || status !== 'All'
                ? 'No projects match these filters'
                : 'No projects yet'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {searchQuery || status !== 'All'
                ? 'Try clearing the search or choosing another status.'
                : 'Create your first project to get started.'}
            </p>
            {!searchQuery && status === 'All' ? (
              <Button className="mt-6" onClick={() => setIsModalOpen(true)}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Create Project
              </Button>
            ) : (
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => {
                  setSearchQuery('')
                  setStatus('All')
                }}
              >
                Clear Filters
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {!isLoading && !error && filteredProjects.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}
