interface WorkflowOverviewProps {
  counts: {
    todo: number
    inProgress: number
    review: number
    done: number
  }
  overdue: number
  onOpenTasks: () => void
}

export function WorkflowOverview({
  counts,
  overdue,
  onOpenTasks,
}: WorkflowOverviewProps) {
  const stages = [
    { label: 'To Do', value: counts.todo, bar: 'bg-slate-400', dot: 'bg-slate-400' },
    {
      label: 'In Progress',
      value: counts.inProgress,
      bar: 'bg-blue-500',
      dot: 'bg-blue-500',
    },
    {
      label: 'In Review',
      value: counts.review,
      bar: 'bg-amber-500',
      dot: 'bg-amber-500',
    },
    {
      label: 'Done',
      value: counts.done,
      bar: 'bg-emerald-500',
      dot: 'bg-emerald-500',
    },
  ]

  const total = stages.reduce((sum, stage) => sum + stage.value, 0)
  const completion = total ? Math.round((counts.done / total) * 100) : 0

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white shadow-sm shadow-slate-900/[0.03] lg:col-span-2">
      <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="font-semibold text-slate-900">Workflow</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            {counts.done} of {total} tasks completed
          </p>
        </div>
        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-semibold text-slate-700 tabular-nums">
          {completion}%
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 py-5">
        <div
          className="flex h-2.5 overflow-hidden rounded-full bg-slate-100"
          role="img"
          aria-label={`${completion}% of tasks completed across ${total} tasks`}
        >
          {stages.map((stage) => (
            <div
              key={stage.label}
              className={stage.bar}
              style={{ width: `${total ? (stage.value / total) * 100 : 0}%` }}
            />
          ))}
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stages.map((stage) => (
            <div key={stage.label}>
              <dt className="flex items-center gap-1.5 text-xs text-slate-500">
                <span
                  className={`h-2 w-2 rounded-full ${stage.dot}`}
                  aria-hidden="true"
                />
                {stage.label}
              </dt>
              <dd className="mt-1 text-xl font-semibold text-slate-900 tabular-nums">
                {stage.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2.5">
          <p className="text-xs text-slate-600">
            {overdue > 0 ? (
              <>
                <span className="font-semibold text-rose-700">
                  {overdue} overdue
                </span>{' '}
                · clear these before they pile up
              </>
            ) : (
              'Everything is on track. Keep the board moving.'
            )}
          </p>
          <button
            type="button"
            onClick={onOpenTasks}
            className="text-xs font-medium text-blue-700 underline-offset-4 hover:underline"
          >
            Open My Tasks
          </button>
        </div>
      </div>
    </div>
  )
}
