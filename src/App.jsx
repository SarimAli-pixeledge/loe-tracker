import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import ProjectRow from "./components/ProjectRow";
import Summary from "./components/Summary";

const STORAGE_KEY = "loe-tracker-state";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DEFAULT_STATE = {
  month: MONTHS[new Date().getMonth()],
  workingDays: 22,
  timeOff: 0,
  publicHolidays: 0,
  projects: [{ id: crypto.randomUUID(), name: "Project Alpha", allocation: 50 }],
};

function roundToOne(value) {
  return Math.round(value * 10) / 10;
}

function clampPercentage(value) {
  if (value === "") {
    return "";
  }

  const numericValue = Number(value);

  if (Number.isNaN(numericValue)) {
    return "";
  }

  return Math.min(100, Math.max(0, numericValue));
}

function clampWorkingDays(value) {
  if (value === "") {
    return "";
  }

  const numericValue = Number(value);

  if (Number.isNaN(numericValue)) {
    return "";
  }

  return Math.min(31, Math.max(0, Math.round(numericValue)));
}

function getStoredState() {
  if (typeof window === "undefined") {
    return DEFAULT_STATE;
  }

  try {
    const rawState = window.localStorage.getItem(STORAGE_KEY);

    if (!rawState) {
      return DEFAULT_STATE;
    }

    const parsedState = JSON.parse(rawState);

    return {
      ...DEFAULT_STATE,
      ...parsedState,
      projects:
        parsedState.projects?.length > 0
          ? parsedState.projects.map((project) => ({
              id: project.id || crypto.randomUUID(),
              name: project.name || "",
              allocation: clampPercentage(project.allocation ?? 0),
            }))
          : DEFAULT_STATE.projects,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [formState, setFormState] = useState(getStoredState);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
    }
  }, [formState]);

  const totals = useMemo(() => {
    const projectTotal = formState.projects.reduce(
      (sum, project) => sum + Number(project.allocation || 0),
      0,
    );
    const timeOff = Number(formState.timeOff || 0);
    const publicHolidays = Number(formState.publicHolidays || 0);
    const grandTotal = roundToOne(projectTotal + timeOff + publicHolidays);
    const remaining = roundToOne(100 - grandTotal);

    return {
      projectTotal: roundToOne(projectTotal),
      timeOff: roundToOne(timeOff),
      publicHolidays: roundToOne(publicHolidays),
      grandTotal,
      remaining,
      isValid: Math.abs(grandTotal - 100) < 0.001,
    };
  }, [formState]);

  const updateProject = (id, key, value) => {
    setFormState((currentState) => ({
      ...currentState,
      projects: currentState.projects.map((project) =>
        project.id === id
          ? {
              ...project,
              [key]: key === "allocation" ? clampPercentage(value) : value,
            }
          : project,
      ),
    }));
  };

  const addProject = () => {
    setFormState((currentState) => ({
      ...currentState,
      projects: [
        ...currentState.projects,
        {
          id: crypto.randomUUID(),
          name: "",
          allocation: 0,
        },
      ],
    }));
  };

  const removeProject = (id) => {
    setFormState((currentState) => ({
      ...currentState,
      projects:
        currentState.projects.length === 1
          ? currentState.projects
          : currentState.projects.filter((project) => project.id !== id),
    }));
  };

  const updateTopLevelField = (key, value) => {
    setFormState((currentState) => ({
      ...currentState,
      [key]:
        key === "workingDays"
          ? clampWorkingDays(value)
          : ["timeOff", "publicHolidays"].includes(key)
            ? clampPercentage(value)
            : value,
    }));
  };

  const resetForm = () => {
    setFormState({
      ...DEFAULT_STATE,
      month: MONTHS[new Date().getMonth()],
      projects: [{ id: crypto.randomUUID(), name: "Project Alpha", allocation: 50 }],
    });
  };

  const validationTone = totals.isValid
    ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
    : "border-rose-400/40 bg-rose-500/10 text-rose-200";

  return (
    <div className="min-h-screen px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <Header
          month={formState.month}
          months={MONTHS}
          workingDays={formState.workingDays}
          onMonthChange={(value) => updateTopLevelField("month", value)}
          onWorkingDaysChange={(value) => updateTopLevelField("workingDays", value)}
          onReset={resetForm}
        />

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-glow backdrop-blur">
            <div className="flex flex-col gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">
                  Project Allocations
                </p>
                <h2 className="mt-2 font-display text-2xl text-white">
                  Assign monthly effort
                </h2>
              </div>
              <button
                type="button"
                onClick={addProject}
                className="inline-flex items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200/60 hover:bg-cyan-300/20"
              >
                Add Project
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {formState.projects.map((project, index) => (
                <ProjectRow
                  key={project.id}
                  index={index}
                  project={project}
                  canRemove={formState.projects.length > 1}
                  onChange={updateProject}
                  onRemove={removeProject}
                />
              ))}
            </div>
          </section>

          <div className="space-y-6">
            <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-glow backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-200/70">
                Availability
              </p>
              <h2 className="mt-2 font-display text-2xl text-white">
                Time off and holidays
              </h2>

              <div className="mt-5 grid gap-4">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-300">Time Off (%)</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formState.timeOff}
                    onChange={(event) => updateTopLevelField("timeOff", event.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-300">
                    Public Holidays (%)
                  </span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formState.publicHolidays}
                    onChange={(event) =>
                      updateTopLevelField("publicHolidays", event.target.value)
                    }
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60"
                  />
                </label>
              </div>

              <div
                className={`mt-5 rounded-2xl border px-4 py-3 text-sm font-medium ${validationTone}`}
              >
                {totals.isValid
                  ? "Allocation is balanced. Total effort equals 100%."
                  : `Total effort must equal 100%. You are currently at ${totals.grandTotal}%.`}
              </div>
            </section>

            <Summary totals={totals} projects={formState.projects} />
          </div>
        </div>
      </div>
    </div>
  );
}
