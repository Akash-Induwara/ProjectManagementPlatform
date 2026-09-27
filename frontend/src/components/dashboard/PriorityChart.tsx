import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts'
import { Card, CardContent, CardHeader } from '@/components/ui'
import type { TaskByPriority } from '@/types'

interface PriorityChartProps {
  data: TaskByPriority[]
}

const PRIORITY_COLORS: Record<string, string> = {
  Low: '#94a3b8',
  Medium: '#3b82f6',
  High: '#f59e0b',
  Critical: '#ef4444',
}

export function PriorityChart({ data }: PriorityChartProps) {
  const chartData = data.map((item) => ({
    name: item.priority,
    value: item.count,
    color: PRIORITY_COLORS[item.priority] || '#94a3b8',
  }))

  const total = chartData.reduce((sum, item) => sum + item.value, 0)

  if (total === 0) {
    return (
      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Tasks by Priority</h3>
        </CardHeader>
        <CardContent>
          <div className="h-[280px] flex items-center justify-center text-gray-400 text-sm">
            No tasks yet
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-gray-900">Tasks by Priority</h3>
        <p className="text-sm text-gray-500 mt-1">
          Distribution across priorities
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                fontSize: '12px',
              }}
            />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              wrapperStyle={{ fontSize: '12px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}