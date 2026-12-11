import { Menu, LogOut, Settings, ChevronDown, ChevronRight } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { useAuth } from '@/hooks/useAuth'
import { Avatar } from '@/components/ui/Avatar'

interface HeaderProps {
  onMenuClick: () => void
}

const SECTION_BY_PATH: Record<string, string> = {
  dashboard: 'Dashboard',
  projects: 'Projects',
  tasks: 'My Tasks',
  team: 'Team',
  settings: 'Settings',
}

const ROLE_LABEL: Record<string, string> = {
  Admin: 'Admin',
  ProjectManager: 'Project manager',
  TeamMember: 'Team member',
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const section = SECTION_BY_PATH[pathname.split('/')[1]] ?? 'Workspace'

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex items-center gap-2 text-sm">
            <li className="hidden text-slate-500 sm:block">Workspace</li>
            <li className="hidden sm:block" aria-hidden="true">
              <ChevronRight className="h-4 w-4 text-slate-300" />
            </li>
            <li className="truncate font-medium text-slate-900">{section}</li>
          </ol>
        </nav>

        <div className="ml-auto">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                className="flex items-center gap-2 rounded-lg p-1.5 text-left transition-colors hover:bg-slate-100"
                aria-label="Open account menu"
              >
                <Avatar
                  name={user?.fullName || 'User'}
                  src={user?.profilePictureUrl}
                  size="sm"
                />
                <span className="hidden sm:block">
                  <span className="block text-sm font-medium leading-tight text-slate-900">
                    {user?.fullName}
                  </span>
                  <span className="block text-xs leading-tight text-slate-500">
                    {ROLE_LABEL[user?.role ?? ''] ?? user?.role}
                  </span>
                </span>
                <ChevronDown
                  className="hidden h-4 w-4 text-slate-400 sm:block"
                  aria-hidden="true"
                />
              </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                className="z-50 w-60 animate-fade-in rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-900/5"
              >
                <DropdownMenu.Label className="px-3 py-2">
                  <span className="block truncate text-sm font-medium text-slate-900">
                    {user?.fullName}
                  </span>
                  <span className="block truncate text-xs text-slate-500">
                    {user?.email}
                  </span>
                </DropdownMenu.Label>
                <DropdownMenu.Separator className="my-1 h-px bg-slate-100" />
                <DropdownMenu.Item
                  onSelect={() => navigate('/settings')}
                  className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-700 outline-none transition-colors focus:bg-slate-100"
                >
                  <Settings className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  Account settings
                </DropdownMenu.Item>
                <DropdownMenu.Item
                  onSelect={logout}
                  className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-700 outline-none transition-colors focus:bg-red-50"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign out
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>
    </header>
  )
}
