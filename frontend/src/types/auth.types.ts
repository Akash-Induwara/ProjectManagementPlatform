export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  fullName: string
  profilePictureUrl: string | null
  role: 'Admin' | 'ProjectManager' | 'TeamMember'
  isActive: boolean
  createdAt: string
  updatedAt: string | null
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  firstName: string
  lastName: string
  password: string
  role?: string
}

export interface AuthResponse {
  token: string
  refreshToken: string
  user: User
  expiresAt: string
}