import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { authService } from '@/services'
import { useAuth } from './useAuth'
import type { LoginRequest, RegisterRequest } from '@/types'
import axios from 'axios'

export function useLogin() {
  const { login } = useAuth()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (data) => {
      login(data)
      toast.success(`Welcome back, ${data.user.firstName}!`)
      navigate('/dashboard')
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || 'Login failed. Please try again.'
        toast.error(message)
      } else {
        toast.error('An unexpected error occurred')
      }
    },
  })
}

export function useRegister() {
  const { login } = useAuth()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: RegisterRequest) => authService.register(data),
    onSuccess: (data) => {
      login(data)
      toast.success('Account created successfully!')
      navigate('/dashboard')
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || 'Registration failed. Please try again.'
        toast.error(message)
      } else {
        toast.error('An unexpected error occurred')
      }
    },
  })
}