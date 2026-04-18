"use client";

import { motion } from "framer-motion";
import { computeFastingStreak } from "../lib/dateUtils";
import { useFastingStore } from "../store/useFastingStore";

export function StatsCard() {
  const totalGoal = useFastingStore((s) => s.totalGoal);
  const completedDays = useFastingStore((s) => s.completedDays);
  const completed = completedDays.length;
  const remaining = Math.max(0, totalGoal - completed);
  const streak = computeFastingStreak(completedDays);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="rounded-2xl border border-zinc-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/50"
    >
      <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
        Stats
      </p>
      <dl className="mt-4 grid grid-cols-2 gap-4 sm:gap-6">
        <div>
          <dt className="text-xs uppercase tracking-wide text-zinc-400">
            Remaining
          </dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
            {remaining}
            <span className="text-sm font-normal text-zinc-400"> days</span>
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-zinc-400">
            Streak
          </dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
            {streak}
            <span className="text-sm font-normal text-zinc-400">
              {" "}
              {streak === 1 ? "fast" : "fasts"}
            </span>
          </dd>
        </div>
      </dl>
      <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
        Streak counts consecutive Monday / Thursday completions up to your
        latest logged day.
      </p>
    </motion.section>
  );
}
