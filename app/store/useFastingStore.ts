"use client";

import { format } from "date-fns";
import { create } from "zustand";
import {
  persist,
  type PersistStorage,
} from "zustand/middleware";
import { toDateKey } from "../lib/dateUtils";
import {
  DEFAULT_FASTING_STATE,
  FASTING_STORAGE_KEY,
  readFastingData,
  writeFastingData,
  type FastingPersistedState,
} from "../lib/storage";

export type ProgressSnapshot = {
  completed: number;
  total: number;
  percent: number;
};

type FastingState = FastingPersistedState & {
  loadData: () => void;
  addFastingDay: (date: Date) => { ok: true } | { ok: false; reason: string };
  isFastingDay: (date: Date) => boolean;
  getProgress: () => ProgressSnapshot;
  resetData: () => void;
};

const fastingStorage: PersistStorage<FastingPersistedState> = {
  getItem: () => {
    if (typeof window === "undefined") return null;
    const state = readFastingData();
    return { state, version: 0 };
  },
  setItem: (_name, value) => {
    writeFastingData(value.state);
  },
  removeItem: () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(FASTING_STORAGE_KEY);
    }
  },
};

const initialData: FastingPersistedState = {
  totalGoal: DEFAULT_FASTING_STATE.totalGoal,
  completedDays: [...DEFAULT_FASTING_STATE.completedDays],
  schedule: [...DEFAULT_FASTING_STATE.schedule],
  startDate: DEFAULT_FASTING_STATE.startDate,
};

export const useFastingStore = create<FastingState>()(
  persist(
    (set, get) => ({
      ...initialData,
      loadData: () => {
        set(() => readFastingData());
      },
      addFastingDay: (date: Date) => {
        if (!get().isFastingDay(date)) {
          return {
            ok: false,
            reason: "You can only log fasting on Monday or Thursday.",
          };
        }
        const key = toDateKey(date);
        const { completedDays, startDate } = get();
        if (completedDays.includes(key)) {
          return { ok: false, reason: "You already logged today." };
        }
        const next = [...completedDays, key].sort();
        set({
          completedDays: next,
          startDate: startDate || key,
        });
        return { ok: true };
      },
      isFastingDay: (date: Date) => {
        const label = format(date, "EEEE");
        return get().schedule.includes(label);
      },
      getProgress: () => {
        const { completedDays, totalGoal } = get();
        const completed = completedDays.length;
        const total = totalGoal;
        const percent =
          total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;
        return { completed, total, percent };
      },
      resetData: () => {
        set({
          ...initialData,
          completedDays: [],
          startDate: "",
        });
      },
    }),
    {
      name: "fasting-habit-tracker",
      storage: fastingStorage,
      partialize: (s) => ({
        totalGoal: s.totalGoal,
        completedDays: s.completedDays,
        schedule: s.schedule,
        startDate: s.startDate,
      }),
      skipHydration: true,
    },
  ),
);
