export const FASTING_STORAGE_KEY = "fasting-habit-tracker";

export type FastingPersistedState = {
  totalGoal: number;
  completedDays: string[];
  schedule: string[];
  startDate: string;
};

export const DEFAULT_FASTING_STATE: FastingPersistedState = {
  totalGoal: 54,
  completedDays: [],
  schedule: ["Monday", "Thursday"],
  startDate: "",
};

function normalizeState(raw: unknown): FastingPersistedState {
  if (!raw || typeof raw !== "object") return { ...DEFAULT_FASTING_STATE };
  const o = raw as Record<string, unknown>;
  return {
    totalGoal:
      typeof o.totalGoal === "number" && o.totalGoal > 0
        ? o.totalGoal
        : DEFAULT_FASTING_STATE.totalGoal,
    completedDays: Array.isArray(o.completedDays)
      ? o.completedDays.filter((x): x is string => typeof x === "string")
      : [],
    schedule: Array.isArray(o.schedule) && o.schedule.length > 0
      ? (o.schedule.filter((x): x is string => typeof x === "string") as string[])
      : [...DEFAULT_FASTING_STATE.schedule],
    startDate: typeof o.startDate === "string" ? o.startDate : "",
  };
}

export function readFastingData(): FastingPersistedState {
  if (typeof window === "undefined") return { ...DEFAULT_FASTING_STATE };
  try {
    const raw = window.localStorage.getItem(FASTING_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_FASTING_STATE };
    return normalizeState(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_FASTING_STATE };
  }
}

export function writeFastingData(data: FastingPersistedState): void {
  if (typeof window === "undefined") return;
  const payload: FastingPersistedState = {
    totalGoal: data.totalGoal,
    completedDays: [...data.completedDays],
    schedule: [...data.schedule],
    startDate: data.startDate,
  };
  window.localStorage.setItem(FASTING_STORAGE_KEY, JSON.stringify(payload));
}
