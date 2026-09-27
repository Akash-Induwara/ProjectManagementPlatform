import { axiosClient } from '@/lib/axios'
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from '@/types'

export const authService = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await axiosClient.post<AuthResponse>('/Auth/login', data)
    return response.data
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await axiosClient.post<AuthResponse>('/Auth/register', data)
    return response.data
  },

  async emailExists(email: string): Promise<boolean> {
    const response = await axiosClient.get<{ exists: boolean }>(
      '/Auth/email-exists',
      { params: { email } }
    )
    return response.data.exists
  },
}