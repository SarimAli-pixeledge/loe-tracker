export default function Header({
  month,
  months,
  workingDays,
  onMonthChange,
  onWorkingDaysChange,
  onReset,
}) {
  return (
    <header className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-glow backdrop-blur">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">LOE Tracker</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight text-white sm:text-5xl">
            Shape project effort before the month begins.
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
            Prototype planner for project allocations, time off, and public holidays with
            real-time validation against a 100% monthly capacity target.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Month
            </span>
            <select
              value={month}
              onChange={(event) => onMonthChange(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60"
            >
              {months.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Working Days
            </span>
            <input
              type="number"
              min="0"
              max="31"
              value={workingDays}
              onChange={(event) => onWorkingDaysChange(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60"
            />
          </label>

          <button
            type="button"
            onClick={onReset}
            className="mt-auto inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-rose-300/50 hover:bg-rose-400/10 hover:text-rose-100"
          >
            Reset Planner
          </button>
        </div>
      </div>
    </header>
  );
}
