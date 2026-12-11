import { useState } from 'react'
import { format } from 'date-fns'
import { Mail, Search, Users as UsersIcon } from 'lucide-react'
import { Button, Card, CardContent, Input, Badge } from '@/components/ui'
import { Avatar } from '@/components/ui/Avatar'
import { useUsers } from '@/hooks/useUsers'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'

const ROLES = [
  { value: 'All', label: 'All' },
  { value: 'Admin', label: 'Admins' },
  { value: 'ProjectManager', label: 'Project managers' },
  { value: 'TeamMember', label: 'Team members' },
] as const

const ROLE_CONFIG = {
  Admin: { label: 'Admin', variant: 'danger' as const },
  ProjectManager: { label: 'Project Manager', variant: 'warning' as const },
  TeamMember: { label: 'Team Member', variant: 'info' as const },
}

export function TeamPage() {
  const { user: currentUser } = useAuth()
  const { data: users, isLoading, error, refetch } = useUsers()
  const [searchQuery, setSearchQuery] = useState('')
  const [role, setRole] = useState<(typeof ROLES)[number]['value']>('All')

  const filteredUsers = (users ?? [])
    .filter((user) => role === 'All' || user.role === role)
    .filter((user) => {
      const query = searchQuery.trim().toLowerCase()
      if (!query) return true
      return (
        user.fullName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
      )
    })

  const counts = ROLES.reduce(
    (acc, option) => {
      acc[option.value] =
        option.value === 'All'
          ? users?.length ?? 0
          : users?.filter((user) => user.role === option.value).length ?? 0
      return acc
    },
    {} as Record<(typeof ROLES)[number]['value'], number>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Team
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {users?.length ?? 0} people in this workspace.
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter team by role"
        >
          {ROLES.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setRole(option.value)}
              aria-pressed={role === option.value}
              className={cn(
                'h-8 rounded-full border px-3 text-xs font-medium transition-colors',
                role === option.value
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              {option.label}
              <span
                className={cn(
                  'ml-1.5 tabular-nums',
                  role === option.value ? 'text-slate-300' : 'text-slate-400'
                )}
              >
                {counts[option.value]}
              </span>
            </button>
          ))}
        </div>

        <div className="relative lg:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search team members"
            placeholder="Search by name or email…"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {isLoading && (
        <div
          className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
          aria-busy="true"
          aria-label="Loading team"
        >
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-slate-200" />
                <div className="flex-1">
                  <div className="mb-2 h-4 w-3/4 rounded bg-slate-200" />
                  <div className="h-3 w-1/2 rounded bg-slate-100" />
                </div>
              </div>
              <div className="mt-4 h-5 w-24 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="font-medium text-rose-700">Failed to load team</p>
            <p className="mt-1 text-sm text-slate-500">
              Check the API connection and try again.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => refetch()}
            >
              Try Again
            </Button>
          </CardContent>
        </Card>
      )}

      {!isLoading && !error && filteredUsers.length === 0 && (
        <Card>
          <CardContent className="py-16 text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
              <UsersIcon className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">
              No team members found
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Try a different search or role filter.
            </p>
            <Button
              variant="outline"
              className="mt-6"
              onClick={() => {
                setSearchQuery('')
                setRole('All')
              }}
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {!isLoading && !error && filteredUsers.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredUsers.map((user) => {
            const roleConfig =
              ROLE_CONFIG[user.role as keyof typeof ROLE_CONFIG] ??
              ROLE_CONFIG.TeamMember
            const isCurrentUser = user.id === currentUser?.id

            return (
              <Card key={user.id}>
                <CardContent>
                  <div className="flex items-start gap-4">
                    <Avatar
                      name={user.fullName}
                      src={user.profilePictureUrl}
                      size="lg"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h2 className="truncate font-semibold text-slate-900">
                          {user.fullName}
                        </h2>
                        {isCurrentUser && (
                          <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                            YOU
                          </span>
                        )}
                      </div>

                      <a
                        href={`mailto:${user.email}`}
                        className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-500 underline-offset-4 hover:text-blue-700 hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{user.email}</span>
                      </a>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <Badge variant={roleConfig.variant}>
                          {roleConfig.label}
                        </Badge>
                        <span className="text-xs text-slate-500">
                          Joined {format(new Date(user.createdAt), 'MMM yyyy')}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
