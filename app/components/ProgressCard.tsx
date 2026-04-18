"use client";

import { motion } from "framer-motion";
import { useFastingStore } from "../store/useFastingStore";

export function ProgressCard() {
  const { completed, total, percent } = useFastingStore((s) => s.getProgress());

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.05 }}
      className="rounded-2xl border border-zinc-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/50"
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Progress
          </p>
          <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">
            {completed}
            <span className="text-lg font-normal text-zinc-400">
              {" "}
              / {total}
            </span>
          </p>
        </div>
        <p className="text-2xl font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
          {percent}%
        </p>
      </div>
      <div className="mt-5 h-3 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      {completed === 0 && (
        <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
          Log your first fasting day on Monday or Thursday to begin your 54-day
          plan.
        </p>
      )}
    </motion.section>
  );
}
