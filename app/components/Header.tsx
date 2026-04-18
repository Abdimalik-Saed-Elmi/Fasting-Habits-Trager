"use client";

import { motion } from "framer-motion";
import { formatDate } from "../lib/dateUtils";

export function Header() {
  const today = new Date();

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col gap-1 border-b border-zinc-200/80 pb-6 dark:border-zinc-800"
    >
      <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        Fasting Tracker
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {formatDate(today)}
      </p>
    </motion.header>
  );
}
