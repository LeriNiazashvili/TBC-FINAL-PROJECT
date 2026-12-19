// ხელახლა გამოყენებადი პატარა UI კომპონენტები

export function Spinner({ label = "იტვირთება..." }) {
  return (
    <div className="flex items-center justify-center gap-3 py-12 text-brand-700" role="status">
      <span className="h-6 w-6 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

export function Alert({ type = "error", children, onRetry }) {
  const styles = type === "error" ? "border-red-200 bg-red-50 text-red-700" : "border-teal-200 bg-teal-50 text-teal-800";
  return (
    <div role={type === "error" ? "alert" : "status"} className={`rounded-xl border px-4 py-3 text-sm ${styles}`}>
      <p>{children}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="mt-2 font-semibold underline">
          სცადეთ თავიდან
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title, text, action }) {
  return (
    <div className="card flex flex-col items-center gap-3 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-2xl" aria-hidden="true">
        🧭
      </div>
      <h3 className="text-lg">{title}</h3>
      {text && <p className="max-w-sm text-sm text-slate-600">{text}</p>}
      {action}
    </div>
  );
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-slate-600">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export function FormField({ label, id, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
      {error && (
        <p className="mt-1 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function ProgressBar({ percent }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-brand-100" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-accent-500 transition-all" style={{ width: `${percent}%` }} />
    </div>
  );
}
