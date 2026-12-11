import { format } from 'date-fns'
import {
  Calendar,
  LogOut,
  Mail,
  Shield,
  User as UserIcon,
} from 'lucide-react'
import { Card, CardContent, CardHeader, Badge, Button } from '@/components/ui'
import { Avatar } from '@/components/ui/Avatar'
import { useAuth } from '@/hooks/useAuth'

const ROLE_CONFIG = {
  Admin: {
    label: 'Admin',
    variant: 'danger' as const,
    description:
      'Full access to every project, task and team member in the workspace.',
  },
  ProjectManager: {
    label: 'Project Manager',
    variant: 'warning' as const,
    description:
      'Can create projects, manage tasks and assign work across their projects.',
  },
  TeamMember: {
    label: 'Team Member',
    variant: 'info' as const,
    description:
      'Sees projects they belong to and can update the tasks assigned to them.',
  },
}

function getSessionExpiry(token: string | null) {
  if (!token) return null
  try {
    const payload = token.split('.')[1]
    if (!payload) return null
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/')
    const parsed = JSON.parse(atob(normalized)) as { exp?: number }
    return parsed.exp ? new Date(parsed.exp * 1000) : null
  } catch {
    return null
  }
}

export function SettingsPage() {
  const { user, token, logout } = useAuth()

  if (!user) return null

  const roleConfig =
    ROLE_CONFIG[user.role as keyof typeof ROLE_CONFIG] ??
    ROLE_CONFIG.TeamMember
  const sessionExpiry = getSessionExpiry(token)

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Your account details and workspace access.
        </p>
      </div>

      <Card>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Avatar
            name={user.fullName}
            src={user.profilePictureUrl}
            size="lg"
            className="h-16 w-16 text-lg"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-semibold text-slate-900">
              {user.fullName}
            </h2>
            <p className="truncate text-sm text-slate-500">{user.email}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Badge variant={roleConfig.variant}>{roleConfig.label}</Badge>
              <Badge variant={user.isActive ? 'success' : 'danger'}>
                {user.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-slate-900">Account Details</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Information attached to your sign-in.
          </p>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <dt className="flex items-center gap-2 text-xs text-slate-500">
                <UserIcon className="h-3.5 w-3.5" aria-hidden="true" />
                First name
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-900">
                {user.firstName}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-2 text-xs text-slate-500">
                <UserIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Last name
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-900">
                {user.lastName}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-2 text-xs text-slate-500">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-900">
                <a
                  href={`mailto:${user.email}`}
                  className="underline-offset-4 hover:text-blue-700 hover:underline"
                >
                  {user.email}
                </a>
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-2 text-xs text-slate-500">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Member since
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-900">
                {format(new Date(user.createdAt), 'MMMM d, yyyy')}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-slate-900">Workspace Access</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            What your role allows you to do.
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-4">
            <Shield
              className="mt-0.5 h-5 w-5 shrink-0 text-slate-400"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-medium text-slate-900">
                {roleConfig.label}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {roleConfig.description}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-slate-900">Session</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            You are signed in on this device.
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-600">
                Token expires{' '}
                <span className="font-medium text-slate-900">
                  {sessionExpiry
                    ? format(sessionExpiry, 'MMM d, yyyy · h:mm a')
                    : 'when you sign out'}
                </span>
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Signing out clears the stored token from this browser.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={logout}
              className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign Out
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
