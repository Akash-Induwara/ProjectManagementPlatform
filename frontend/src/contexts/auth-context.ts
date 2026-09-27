import { createContext } from 'react'
import type { User, AuthResponse } from '@/types'

export interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (authResponse: AuthResponse) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)
