export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white border border-black/5 shadow-sm p-5 ${className}`}>{children}</div>;
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
        {subtitle && <p className="text-muted mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function ProgressBar({ value, className = "" }: { value: number; className?: string }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className={`h-3 rounded-full bg-amy-100 overflow-hidden ${className}`}>
      <div className="h-full rounded-full bg-amy transition-all duration-700" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="inline-block rounded-full bg-amy-50 text-amy-dark text-xs font-medium px-2 py-0.5">{children}</span>;
}

export function Score({ value }: { value: number }) {
  const tone = value >= 85 ? "bg-amy text-white" : value >= 70 ? "bg-amy-100 text-amy-dark" : "bg-black/5 text-muted";
  return <span className={`rounded-md px-1.5 py-0.5 text-xs font-bold ${tone}`}>{value}</span>;
}
