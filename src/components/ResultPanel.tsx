import { AnimatePresence, motion } from "framer-motion";
import { Activity, Award, CheckCircle2, Clock, SearchX } from "lucide-react";
import { ALGORITHM_COMPLEXITY } from "../algorithms/complexity";
import { SearchAlgorithm, SearchResult, SearchStep } from "../algorithms/searchTypes";

interface ResultPanelProps {
  algorithm: SearchAlgorithm;
  arrayLength: number;
  target: number;
  traceResult: SearchResult;
  activeStep: SearchStep | null;
  stepIndex: number;
}

export function ResultPanel({
  algorithm,
  arrayLength,
  target,
  traceResult,
  activeStep,
  stepIndex,
}: ResultPanelProps) {
  const complexity = ALGORITHM_COMPLEXITY[algorithm];
  const totalSteps = traceResult.steps.length;
  const isFinished =
    activeStep !== null &&
    (activeStep.status === "found" || activeStep.status === "not-found");

  const progressPct =
    totalSteps > 0 && stepIndex >= 0
      ? Math.round(((stepIndex + 1) / totalSteps) * 100)
      : 0;

  return (
    <div className="space-y-4">
      {/* Live Statistics */}
      <div className="rounded-2xl border border-slate-200 dark:border-lab-border bg-white/95 dark:bg-lab-surface/95 shadow-lg overflow-hidden">
        <div className="px-4 py-2.5 border-b border-slate-200 dark:border-lab-border bg-slate-50/80 dark:bg-lab-card/80 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
          <Activity className="w-4 h-4 text-purple-400" />
          Live Telemetry
        </div>
        <div className="p-3.5 grid grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-xl p-3 bg-gradient-to-br from-purple-500/10 to-fuchsia-500/10 border border-purple-500/25">
            <div className="text-slate-500 dark:text-slate-400 font-medium">Comparisons</div>
            <motion.div
              key={activeStep?.comparisonsCount ?? 0}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
              className="text-xl font-mono font-extrabold text-purple-600 dark:text-purple-300"
            >
              {activeStep ? activeStep.comparisonsCount : 0}
            </motion.div>
          </div>
          <div className="rounded-xl p-3 bg-gradient-to-br from-indigo-500/10 to-blue-500/10 border border-indigo-500/25">
            <div className="text-slate-500 dark:text-slate-400 font-medium">Current Step</div>
            <div className="text-xl font-mono font-extrabold text-slate-900 dark:text-white">
              {stepIndex >= 0 ? stepIndex + 1 : 0} / {totalSteps}
            </div>
          </div>
          <div className="rounded-xl p-3 bg-gradient-to-br from-cyan-500/10 to-sky-500/10 border border-cyan-500/25">
            <div className="text-slate-500 dark:text-slate-400 font-medium">Current Index</div>
            <div className="text-xl font-mono font-extrabold text-cyan-600 dark:text-cyan-300">
              {activeStep && activeStep.currentIndex >= 0
                ? activeStep.currentIndex
                : "—"}
            </div>
          </div>
          <div className="rounded-xl p-3 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/25">
            <div className="text-slate-500 dark:text-slate-400 font-medium">Progress</div>
            <div className="text-xl font-mono font-extrabold text-emerald-600 dark:text-emerald-300">
              {progressPct}%
            </div>
          </div>
        </div>
      </div>

      {/* Search Result & Learning Takeaways */}
      <div className="rounded-2xl border border-slate-200 dark:border-lab-border bg-white/95 dark:bg-lab-surface/95 shadow-lg overflow-hidden">
        <div className="px-4 py-2.5 border-b border-slate-200 dark:border-lab-border bg-slate-50/80 dark:bg-lab-card/80 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
          <Award className="w-4 h-4 text-emerald-400" />
          Search Result & Takeaways
        </div>
        <div className="p-4 space-y-3 text-xs">
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key="pending"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-xl p-3.5 border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-center"
              >
                {traceResult.error
                  ? "Fix the unsorted array warning to run Binary Search."
                  : "Run the search to completion to inspect the final result and learning takeaways."}
              </motion.div>
            ) : (
              <motion.div
                key="finished"
                initial={{ opacity: 0, scale: 0.96, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="space-y-3"
              >
                <div
                  className={`rounded-2xl p-3.5 border-2 flex items-center justify-between ${
                    traceResult.found
                      ? "bg-gradient-to-r from-emerald-500/20 to-green-500/15 border-emerald-400 text-emerald-800 dark:text-emerald-100 shadow-md shadow-emerald-500/15"
                      : "bg-gradient-to-r from-rose-500/20 to-red-500/15 border-rose-400 text-rose-800 dark:text-rose-100 shadow-md shadow-rose-500/15"
                  }`}
                >
                  <div className="flex items-center gap-2 font-extrabold text-sm tracking-wide">
                    {traceResult.found ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <SearchX className="w-5 h-5 text-rose-400" />
                    )}
                    {traceResult.found ? "FOUND" : "NOT FOUND"}
                  </div>
                  <span className="font-mono font-bold px-2 py-0.5 rounded-lg bg-black/10 dark:bg-white/10">
                    {traceResult.found
                      ? `Index ${traceResult.foundIndex}`
                      : "Returns -1"}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#0b1124] border border-slate-200 dark:border-lab-border">
                    <div className="text-[10px] text-slate-500">Target</div>
                    <div className="font-mono font-bold text-sm">{target}</div>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#0b1124] border border-slate-200 dark:border-lab-border">
                    <div className="text-[10px] text-slate-500">Comparisons</div>
                    <div className="font-mono font-bold text-sm">{traceResult.comparisons}</div>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#0b1124] border border-slate-200 dark:border-lab-border">
                    <div className="text-[10px] text-slate-500">Examined</div>
                    <div className="font-mono font-bold text-sm">{traceResult.elementsExamined}</div>
                  </div>
                </div>

                <div className="rounded-xl p-3 bg-gradient-to-br from-indigo-500/15 to-purple-500/10 border border-indigo-400/30 space-y-1.5 text-slate-700 dark:text-slate-200 leading-relaxed">
                  <div className="font-bold text-indigo-600 dark:text-cyan-300">
                    Learning Takeaways
                  </div>
                  <p>
                    <strong>What happened:</strong>{" "}
                    {algorithm === "linear"
                      ? `Checked elements sequentially starting from index 0 across an array of size ${arrayLength}.`
                      : `Halved the sorted interval [0..${Math.max(0, arrayLength - 1)}] at each step using midpoints.`}
                  </p>
                  <p>
                    <strong>Why it terminated:</strong>{" "}
                    {traceResult.found
                      ? `Target ${target} matched at index ${traceResult.foundIndex} after ${traceResult.comparisons} comparison(s).`
                      : algorithm === "linear"
                      ? `Every element in the array was inspected without a match.`
                      : `The left pointer crossed past the right pointer (left > right), leaving an empty search range.`}
                  </p>
                  <p>
                    <strong>Remember:</strong>{" "}
                    {algorithm === "linear"
                      ? `Linear Search works on unsorted data (O(n) worst case) and is best for small or unsorted collections.`
                      : `Binary Search achieves O(log n) efficiency by discarding half the remaining elements per comparison, provided the array is sorted.`}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Complexity Reference */}
      <div className="rounded-2xl border border-slate-200 dark:border-lab-border bg-white/95 dark:bg-lab-surface/95 shadow-lg overflow-hidden">
        <div className="px-4 py-2.5 border-b border-slate-200 dark:border-lab-border bg-slate-50/80 dark:bg-lab-card/80 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
          <Clock className="w-4 h-4 text-cyan-400" />
          Complexity ({complexity.name})
        </div>
        <div className="p-3.5 grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#0b1124] border border-slate-200 dark:border-lab-border flex justify-between">
            <span className="text-slate-500">Best</span>
            <span className="font-mono font-bold text-emerald-500">{complexity.bestCase}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#0b1124] border border-slate-200 dark:border-lab-border flex justify-between">
            <span className="text-slate-500">Average</span>
            <span className="font-mono font-bold text-amber-400">{complexity.averageCase}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#0b1124] border border-slate-200 dark:border-lab-border flex justify-between">
            <span className="text-slate-500">Worst</span>
            <span className="font-mono font-bold text-rose-500">{complexity.worstCase}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#0b1124] border border-slate-200 dark:border-lab-border flex justify-between">
            <span className="text-slate-500">Space</span>
            <span className="font-mono font-bold text-cyan-400">{complexity.spaceComplexity}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
