import { Mail, User as UserIcon, Shield, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import { Card, CardContent, CardHeader, Badge } from '@/components/ui'
import { Avatar } from '@/components/ui/Avatar'
import { useAuth } from '@/hooks/useAuth'

const ROLE_CONFIG = {
  Admin: { label: 'Admin', variant: 'danger' as const },
  ProjectManager: { label: 'Project Manager', variant: 'warning' as const },
  TeamMember: { label: 'Team Member', variant: 'info' as const },
}

export function SettingsPage() {
  const { user } = useAuth()

  if (!user) return null

  const roleConfig =
    ROLE_CONFIG[user.role as keyof typeof ROLE_CONFIG] ||
    ROLE_CONFIG.TeamMember

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Card */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Profile Information</h2>
          <p className="text-sm text-gray-500 mt-1">
            Your account details
          </p>
        </CardHeader>
        <CardContent>
          {/* Avatar + Name */}
          <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
            <Avatar
              name={user.fullName}
              src={user.profilePictureUrl}
              size="lg"
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {user.fullName}
              </h3>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                <UserIcon className="h-4 w-4" />
                <span>First Name</span>
              </div>
              <p className="text-sm font-medium text-gray-900">
                {user.firstName}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                <UserIcon className="h-4 w-4" />
                <span>Last Name</span>
              </div>
              <p className="text-sm font-medium text-gray-900">
                {user.lastName}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </div>
              <p className="text-sm font-medium text-gray-900">
                {user.email}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                <Shield className="h-4 w-4" />
                <span>Role</span>
              </div>
              <Badge variant={roleConfig.variant}>{roleConfig.label}</Badge>
            </div>

            <div>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                <Calendar className="h-4 w-4" />
                <span>Member Since</span>
              </div>
              <p className="text-sm font-medium text-gray-900">
                {format(new Date(user.createdAt), 'MMMM d, yyyy')}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                <Shield className="h-4 w-4" />
                <span>Status</span>
              </div>
              <Badge variant={user.isActive ? 'success' : 'danger'}>
                {user.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Coming Soon Card */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-900">Coming Soon</h2>
          <p className="text-sm text-gray-500 mt-1">
            More features we're working on
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              <span>Change password</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              <span>Upload profile picture</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              <span>Email notifications</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              <span>Theme preferences</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}