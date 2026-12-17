import { motion } from "framer-motion";
import { GitCompare, Play, StepForward } from "lucide-react";
import { SearchAlgorithm } from "../algorithms/searchTypes";
import { LearningMode } from "../store/searchStore";

interface AlgorithmSelectorProps {
  algorithm: SearchAlgorithm;
  learningMode: LearningMode;
  onSelectAlgorithm: (alg: SearchAlgorithm) => void;
  onSelectMode: (mode: LearningMode) => void;
}

const MODES: Array<{ id: LearningMode; label: string; icon: typeof Play }> = [
  { id: "step", label: "Step", icon: StepForward },
  { id: "auto", label: "Auto", icon: Play },
  { id: "compare", label: "Compare", icon: GitCompare },
];

export function AlgorithmSelector({
  algorithm,
  learningMode,
  onSelectAlgorithm,
  onSelectMode,
}: AlgorithmSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <span className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-cyan-300/80 mb-2">
          Learning Mode
        </span>
        <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-slate-100 dark:bg-[#080d1d] border border-slate-200 dark:border-lab-border">
          {MODES.map(({ id, label, icon: Icon }) => {
            const active = learningMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectMode(id)}
                className={`relative flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-colors z-10 ${
                  active
                    ? "text-white"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="learning-mode-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className={`absolute inset-0 rounded-xl -z-10 shadow-md ${
                      id === "compare"
                        ? "bg-gradient-to-r from-fuchsia-600 to-purple-600"
                        : "bg-gradient-to-r from-indigo-600 to-cyan-500"
                    }`}
                  />
                )}
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {learningMode !== "compare" && (
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-cyan-300/80 mb-2">
            Algorithm
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => onSelectAlgorithm("linear")}
              className={`relative p-3 rounded-2xl border-2 text-left transition-all overflow-hidden ${
                algorithm === "linear"
                  ? "border-cyan-400 bg-gradient-to-br from-cyan-500/20 to-blue-600/15 text-cyan-800 dark:text-cyan-100 shadow-lg shadow-cyan-500/15"
                  : "border-slate-200 dark:border-lab-border bg-slate-50 dark:bg-[#0b1124] text-slate-700 dark:text-slate-300 hover:border-cyan-400/50"
              }`}
            >
              <div className="text-sm font-extrabold tracking-tight">Linear Search</div>
              <div className="text-[11px] opacity-85 font-mono mt-0.5">
                O(n) • Any array
              </div>
            </motion.button>

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => onSelectAlgorithm("binary")}
              className={`relative p-3 rounded-2xl border-2 text-left transition-all overflow-hidden ${
                algorithm === "binary"
                  ? "border-violet-400 bg-gradient-to-br from-indigo-500/25 to-purple-600/20 text-indigo-900 dark:text-indigo-100 shadow-lg shadow-purple-500/15"
                  : "border-slate-200 dark:border-lab-border bg-slate-50 dark:bg-[#0b1124] text-slate-700 dark:text-slate-300 hover:border-violet-400/50"
              }`}
            >
              <div className="text-sm font-extrabold tracking-tight">Binary Search</div>
              <div className="text-[11px] opacity-85 font-mono mt-0.5">
                O(log n) • Sorted
              </div>
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}
