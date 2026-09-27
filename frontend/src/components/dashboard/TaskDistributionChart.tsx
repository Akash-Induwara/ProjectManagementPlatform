import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { Card, CardContent, CardHeader } from '@/components/ui'

interface TaskDistributionChartProps {
  data: {
    todo: number
    inProgress: number
    review: number
    done: number
  }
}

export function TaskDistributionChart({ data }: TaskDistributionChartProps) {
  const chartData = [
    { name: 'To Do', value: data.todo, color: '#94a3b8' },
    { name: 'In Progress', value: data.inProgress, color: '#3b82f6' },
    { name: 'Review', value: data.review, color: '#f59e0b' },
    { name: 'Done', value: data.done, color: '#10b981' },
  ]

  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-gray-900">Task Distribution</h3>
        <p className="text-sm text-gray-500 mt-1">
          Tasks by status
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                fontSize: '12px',
              }}
            />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}