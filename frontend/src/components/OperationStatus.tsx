
type OperationStatusProps = {
  title: string
  detail?: string
}

export default function OperationStatus({
  title,
  detail,
}: OperationStatusProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="mt-5 rounded-2xl border border-amber-300/25 bg-amber-400/10 p-5"
    >
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="mt-1 h-6 w-6 shrink-0 animate-spin rounded-full border-2 border-amber-200/30 border-t-amber-200"
        />

        <div>
          <p className="font-semibold text-amber-50">
            {title}
          </p>

          {detail && (
            <p className="mt-2 text-sm leading-6 text-slate-300">
              {detail}
            </p>
          )}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"
      >
        <div className="h-full w-full animate-pulse rounded-full bg-amber-300/50" />
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Processing in progress. Please keep this page open.
      </p>
    </div>
  )
}
