function formatValue(value) {
  return Number.isInteger(value) ? value : value.toFixed(1);
}

function PieChart({ items }) {
  const circumference = 2 * Math.PI * 34;
  let offset = 0;

  return (
    <svg viewBox="0 0 120 120" className="h-44 w-44">
      <circle
        cx="60"
        cy="60"
        r="34"
        fill="transparent"
        stroke="rgba(15,23,42,0.9)"
        strokeWidth="24"
      />
      {items
        .filter((item) => item.value > 0)
        .map((item) => {
          const segmentLength = (item.value / 100) * circumference;
          const dashArray = `${segmentLength} ${circumference - segmentLength}`;
          const segmentOffset = -offset;
          offset += segmentLength;

          return (
            <circle
              key={item.label}
              cx="60"
              cy="60"
              r="34"
              fill="transparent"
              stroke={item.color}
              strokeWidth="24"
              strokeDasharray={dashArray}
              strokeDashoffset={segmentOffset}
              transform="rotate(-90 60 60)"
            />
          );
        })}
      <circle cx="60" cy="60" r="22" fill="#020617" />
      <text
        x="60"
        y="56"
        textAnchor="middle"
        className="fill-slate-300 text-[7px] uppercase tracking-[0.3em]"
      >
        Total
      </text>
      <text x="60" y="67" textAnchor="middle" className="fill-white text-sm font-semibold">
        100%
      </text>
    </svg>
  );
}

export default function Summary({ totals, projects }) {
  const chartItems = [
    { label: "Projects", value: totals.projectTotal, color: "#38bdf8" },
    { label: "Time Off", value: totals.timeOff, color: "#f59e0b" },
    { label: "Holidays", value: totals.publicHolidays, color: "#10b981" },
  ];

  return (
    <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-glow backdrop-blur">
      <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200/70">Summary</p>
      <h2 className="mt-2 font-display text-2xl text-white">Capacity snapshot</h2>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_220px] lg:items-center">
        <div className="space-y-3">
          <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Projects</span>
              <span className="font-semibold text-cyan-300">
                {formatValue(totals.projectTotal)}%
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {projects.map((project) => (
                <span
                  key={project.id}
                  className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-100"
                >
                  {(project.name || "Untitled Project").trim()}:{" "}
                  {formatValue(Number(project.allocation || 0))}%
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Time Off</p>
              <p className="mt-2 text-2xl font-semibold text-amber-300">
                {formatValue(totals.timeOff)}%
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Public Holidays</p>
              <p className="mt-2 text-2xl font-semibold text-emerald-300">
                {formatValue(totals.publicHolidays)}%
              </p>
            </div>
          </div>

          <div
            className={`rounded-2xl border p-4 ${
              totals.isValid
                ? "border-emerald-400/40 bg-emerald-500/10"
                : "border-rose-400/40 bg-rose-500/10"
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-300">Remaining Percentage</p>
                <p
                  className={`mt-1 text-3xl font-semibold ${
                    totals.isValid ? "text-emerald-300" : "text-rose-300"
                  }`}
                >
                  {formatValue(totals.remaining)}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-300">Overall Total</p>
                <p className="mt-1 text-3xl font-semibold text-white">
                  {formatValue(totals.grandTotal)}%
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center rounded-3xl border border-white/10 bg-slate-950/70 p-5">
          <PieChart items={chartItems} />
          <div className="mt-4 w-full space-y-2">
            {chartItems.map((item) => (
              <div key={item.label} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-300">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.label}
                </div>
                <span className="font-semibold text-white">{formatValue(item.value)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
