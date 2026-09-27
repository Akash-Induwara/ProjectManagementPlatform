import { axiosClient } from '@/lib/axios'
import type { DashboardStats } from '@/types'

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    const response = await axiosClient.get<DashboardStats>('/Dashboard/stats')
    return response.data
  },
}