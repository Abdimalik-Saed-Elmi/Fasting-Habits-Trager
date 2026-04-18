"use client";

import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useFastingStore } from "../store/useFastingStore";

export function ActionButton() {
  const addFastingDay = useFastingStore((s) => s.addFastingDay);

  const handleClick = () => {
    const result = addFastingDay(new Date());
    if (result.ok) {
      toast.success("Nice work — fasting day saved.");
    } else {
      toast.error(result.reason);
    }
  };

  return (
    <motion.div whileTap={{ scale: 0.97 }} whileHover={{ scale: 1.01 }}>
      <button
        type="button"
        onClick={handleClick}
        className="w-full rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-4 text-center text-base font-semibold text-white shadow-lg shadow-emerald-900/20 transition-shadow hover:shadow-xl hover:shadow-emerald-900/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-900"
      >
        I Fasted Today
      </button>
    </motion.div>
  );
}
