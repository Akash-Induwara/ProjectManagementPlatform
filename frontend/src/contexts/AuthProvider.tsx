import { useState, type ReactNode } from 'react'
import { tokenStorage, userStorage } from '@/lib/axios'
import { AuthContext } from './auth-context'
import type { User, AuthResponse } from '@/types'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => userStorage.get())
  const [token, setToken] = useState<string | null>(() => tokenStorage.get())

  const login = (authResponse: AuthResponse) => {
    tokenStorage.set(authResponse.token)
    userStorage.set(authResponse.user)
    setToken(authResponse.token)
    setUser(authResponse.user)
  }

  const logout = () => {
    tokenStorage.remove()
    userStorage.remove()
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
