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
    { name: 'In Progress', value: data.inProgress, color: '#2563eb' },
    { name: 'In Review', value: data.review, color: '#f59e0b' },
    { name: 'Done', value: data.done, color: '#10b981' },
  ]

  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-slate-900">Task Distribution</h3>
        <p className="mt-0.5 text-sm text-slate-500">Tasks by status</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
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
              allowDecimals={false}
            />
            <Tooltip
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{
                borderRadius: '10px',
                border: '1px solid #e2e8f0',
                fontSize: '12px',
                boxShadow: '0 8px 24px rgba(15,23,42,0.08)',
              }}
            />
            <Bar dataKey="value" barSize={44} radius={[6, 6, 0, 0]}>
              {chartData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
