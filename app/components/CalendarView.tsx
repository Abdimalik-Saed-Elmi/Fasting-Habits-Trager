"use client";

import { format, isSameMonth } from "date-fns";
import { motion } from "framer-motion";
import {
  checkIfFastingDay,
  getMonthGrid,
  getWeekDays,
  isSameDay,
  toDateKey,
} from "../lib/dateUtils";
import { useFastingStore } from "../store/useFastingStore";

export function CalendarView() {
  const completedDays = useFastingStore((s) => s.completedDays);
  const completedSet = new Set(completedDays);
  const viewDate = new Date();
  const grid = getMonthGrid(viewDate);
  const weekDays = getWeekDays();
  const today = new Date();

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="rounded-2xl border border-zinc-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/50"
    >
      <h2 className="text-lg font-semibold text-foreground">
        {format(viewDate, "MMMM yyyy")}
      </h2>
      <div
        className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-medium text-zinc-500 dark:text-zinc-400"
        aria-hidden
      >
        {weekDays.map((d) => (
          <div key={d} className="py-2">
            {d}
          </div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {grid.map((day) => {
          const key = toDateKey(day);
          const inMonth = isSameMonth(day, viewDate);
          const isToday = isSameDay(day, today);
          const fasting = checkIfFastingDay(day);
          const done = completedSet.has(key);

          return (
            <div
              key={key}
              className={[
                "flex aspect-square items-center justify-center rounded-lg text-sm transition-colors",
                !inMonth && "opacity-25",
                fasting && !done && inMonth && "bg-amber-100/80 dark:bg-amber-950/40",
                done && "bg-emerald-500 font-semibold text-white shadow-sm",
                isToday &&
                  !done &&
                  "ring-2 ring-zinc-400 ring-offset-2 ring-offset-white dark:ring-zinc-500 dark:ring-offset-zinc-900",
                !done && !fasting && inMonth && "bg-zinc-50 dark:bg-zinc-800/50",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {format(day, "d")}
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-4 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-amber-100 dark:bg-amber-950/60" />
          Fasting day (Mon / Thu)
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-emerald-500" />
          Completed
        </span>
      </div>
    </motion.section>
  );
}
