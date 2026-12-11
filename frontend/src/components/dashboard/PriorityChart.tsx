import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { Card, CardContent, CardHeader } from '@/components/ui'
import type { TaskByPriority } from '@/types'

interface PriorityChartProps {
  data: TaskByPriority[]
}

const PRIORITY_COLORS: Record<string, string> = {
  Low: '#94a3b8',
  Medium: '#2563eb',
  High: '#f59e0b',
  Critical: '#e11d48',
}

const PRIORITY_ORDER = ['Critical', 'High', 'Medium', 'Low']

export function PriorityChart({ data }: PriorityChartProps) {
  const chartData = [...data]
    .sort(
      (a, b) =>
        PRIORITY_ORDER.indexOf(a.priority) - PRIORITY_ORDER.indexOf(b.priority)
    )
    .map((item) => ({
      name: item.priority,
      value: item.count,
      color: PRIORITY_COLORS[item.priority] || '#94a3b8',
    }))

  const total = chartData.reduce((sum, item) => sum + item.value, 0)

  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-slate-900">Tasks by Priority</h3>
        <p className="mt-0.5 text-sm text-slate-500">
          Where the pressure is right now
        </p>
      </CardHeader>
      <CardContent>
        {total === 0 ? (
          <div className="flex h-[280px] items-center justify-center text-sm text-slate-400">
            No tasks yet
          </div>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={252}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={62}
                  outerRadius={92}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                    boxShadow: '0 8px 24px rgba(15,23,42,0.08)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
              {chartData.map((entry) => (
                <li key={entry.name} className="flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: entry.color }}
                    aria-hidden="true"
                  />
                  {entry.name}
                  <span className="font-medium text-slate-900 tabular-nums">
                    {entry.value}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </CardContent>
    </Card>
  )
}
