export default function ProjectRow({ project, index, canRemove, onChange, onRemove }) {
  return (
    <div className="grid gap-3 rounded-3xl border border-white/10 bg-slate-950/60 p-4 md:grid-cols-[1fr_160px_auto] md:items-end">
      <label className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Project {index + 1}
        </span>
        <input
          type="text"
          value={project.name}
          onChange={(event) => onChange(project.id, "name", event.target.value)}
          placeholder="Enter project name"
          className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60"
        />
      </label>

      <label className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Allocation %
        </span>
        <input
          type="number"
          min="0"
          max="100"
          value={project.allocation}
          onChange={(event) => onChange(project.id, "allocation", event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60"
        />
      </label>

      <button
        type="button"
        onClick={() => onRemove(project.id)}
        disabled={!canRemove}
        className="inline-flex h-[50px] items-center justify-center rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold transition hover:border-rose-300/40 hover:bg-rose-500/10 hover:text-rose-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Remove
      </button>
    </div>
  );
}
