export function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-busy="true" aria-label="Loading dashboard">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="h-4 w-24 rounded bg-slate-200" />
                <div className="mt-3 h-8 w-12 rounded bg-slate-200" />
              </div>
              <div className="h-10 w-10 rounded-lg bg-slate-100" />
            </div>
            <div className="mt-4 h-3 w-32 rounded bg-slate-100" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <div className="h-5 w-24 rounded bg-slate-200" />
          <div className="mt-5 h-2.5 w-full rounded-full bg-slate-100" />
          <div className="mt-6 grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, index) => (
              <div key={index}>
                <div className="h-3 w-16 rounded bg-slate-100" />
                <div className="mt-2 h-6 w-8 rounded bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="h-5 w-28 rounded bg-slate-200" />
          <div className="mt-5 space-y-4">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="h-10 w-12 rounded-lg bg-slate-100" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 rounded bg-slate-200" />
                  <div className="h-3 w-1/2 rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {[...Array(2)].map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="h-5 w-32 rounded bg-slate-200" />
            <div className="mt-6 h-64 rounded-lg bg-slate-100" />
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="h-5 w-32 rounded bg-slate-200" />
        <div className="mt-6 space-y-4">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="h-9 w-9 rounded-lg bg-slate-100" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 rounded bg-slate-200" />
                <div className="h-3 w-1/2 rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
