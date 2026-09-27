import { axiosClient } from '@/lib/axios'
import type { User } from '@/types'

export const userService = {
  async getAll(): Promise<User[]> {
    const response = await axiosClient.get<User[]>('/Users')
    return response.data
  },

  async getById(id: string): Promise<User> {
    const response = await axiosClient.get<User>(`/Users/${id}`)
    return response.data
  },
}