import { useState } from 'react'
import { Search, Mail, Users as UsersIcon } from 'lucide-react'
import { Card, CardContent, Input, Badge } from '@/components/ui'
import { Avatar } from '@/components/ui/Avatar'
import { useUsers } from '@/hooks/useUsers'
import { useAuth } from '@/hooks/useAuth'

const ROLE_CONFIG = {
  Admin: { label: 'Admin', variant: 'danger' as const },
  ProjectManager: { label: 'Project Manager', variant: 'warning' as const },
  TeamMember: { label: 'Team Member', variant: 'info' as const },
}

export function TeamPage() {
  const { user: currentUser } = useAuth()
  const { data: users, isLoading, error } = useUsers()
  const [searchQuery, setSearchQuery] = useState('')

  const filteredUsers = users?.filter(
    (user) =>
      user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Team</h1>
        <p className="text-gray-600 mt-1">
          Manage team members and their roles
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search team members..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-lg border border-gray-200 p-6 animate-pulse"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 bg-gray-200 rounded-full" />
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
              <div className="h-6 bg-gray-200 rounded w-24" />
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-red-600 font-medium">Failed to load team</p>
          </CardContent>
        </Card>
      )}

      {/* Empty */}
      {!isLoading && !error && filteredUsers?.length === 0 && (
        <Card>
          <CardContent className="py-16 text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-blue-50 mb-4">
              <UsersIcon className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {searchQuery ? 'No members found' : 'No team members yet'}
            </h3>
            <p className="text-sm text-gray-500">
              {searchQuery
                ? 'Try a different search term'
                : 'Team members will appear here'}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Users Grid */}
      {!isLoading && filteredUsers && filteredUsers.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUsers.map((user) => {
            const roleConfig =
              ROLE_CONFIG[user.role as keyof typeof ROLE_CONFIG] ||
              ROLE_CONFIG.TeamMember
            const isCurrentUser = user.id === currentUser?.id

            return (
              <Card
                key={user.id}
                className="hover:shadow-md transition-shadow"
              >
                <CardContent>
                  <div className="flex items-start gap-4">
                    <Avatar
                      name={user.fullName}
                      src={user.profilePictureUrl}
                      size="lg"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 truncate">
                          {user.fullName}
                        </h3>
                        {isCurrentUser && (
                          <span className="text-[10px] font-medium text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                            YOU
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
                        <Mail className="h-3.5 w-3.5 flex-shrink-0" />
                        <span className="truncate">{user.email}</span>
                      </div>

                      <Badge variant={roleConfig.variant}>
                        {roleConfig.label}
                      </Badge>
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