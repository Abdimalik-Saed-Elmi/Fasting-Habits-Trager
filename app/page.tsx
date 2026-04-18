"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ActionButton } from "./components/ActionButton";
import { CalendarView } from "./components/CalendarView";
import { Header } from "./components/Header";
import { ProgressCard } from "./components/ProgressCard";
import { StatsCard } from "./components/StatsCard";
import { checkIfFastingDay } from "./lib/dateUtils";
import { useFastingStore } from "./store/useFastingStore";

export default function Home() {
  const resetData = useFastingStore((s) => s.resetData);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    void Promise.resolve(useFastingStore.persist.rehydrate()).finally(() =>
      setHydrated(true),
    );
  }, []);

  const isFastingToday = checkIfFastingDay(new Date());

  const handleReset = () => {
    if (
      typeof window !== "undefined" &&
      window.confirm(
        "Reset all fasting progress? This removes saved days from this device.",
      )
    ) {
      resetData();
      toast.success("Progress cleared.");
    }
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-full flex-1 items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-300 border-t-emerald-600 dark:border-zinc-600 dark:border-t-emerald-400" />
      </div>
    );
  }

  return (
    <div className="min-h-full flex-1 bg-zinc-50 dark:bg-zinc-950">
      <main className="mx-auto flex w-full max-w-lg flex-col gap-6 px-4 py-10 sm:px-6 lg:max-w-2xl lg:py-14">
        {isFastingToday && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl border border-amber-200/80 bg-amber-50 px-4 py-3 text-center text-sm font-medium text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100"
            role="status"
          >
            Today is a fasting day 💪
          </motion.div>
        )}

        <Header />

        <div className="flex flex-col gap-6">
          <ProgressCard />
          <StatsCard />
          <CalendarView />
          <ActionButton />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="flex justify-center pt-2"
        >
          <button
            type="button"
            onClick={handleReset}
            className="text-sm text-zinc-500 underline-offset-4 transition-colors hover:text-zinc-800 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            Reset all data
          </button>
        </motion.div>
      </main>
    </div>
  );
}
