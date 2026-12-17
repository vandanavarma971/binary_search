import { motion } from "framer-motion";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
} from "lucide-react";
import { PREDEFINED_EXAMPLES } from "../utils/arrayGenerator";
import { isArraySorted } from "../utils/validation";
import { LearningMode, useSearchStore } from "../store/searchStore";

interface SearchControlsProps {
  learningMode: LearningMode;
}

export function SearchControls({ learningMode }: SearchControlsProps) {
  const algorithm = useSearchStore((s) => s.algorithm);
  const arrayValues = useSearchStore((s) => s.arrayValues);
  const arrayInputText = useSearchStore((s) => s.arrayInputText);
  const arrayInputError = useSearchStore((s) => s.arrayInputError);
  const targetInputText = useSearchStore((s) => s.targetInputText);
  const targetInputError = useSearchStore((s) => s.targetInputError);
  const randomSize = useSearchStore((s) => s.randomSize);
  const randomMin = useSearchStore((s) => s.randomMin);
  const randomMax = useSearchStore((s) => s.randomMax);
  const speed = useSearchStore((s) => s.speed);
  const isPlaying = useSearchStore((s) => s.isPlaying);
  const currentStepIndex = useSearchStore((s) => s.currentStepIndex);
  const compareStepIndex = useSearchStore((s) => s.compareStepIndex);
  const traceResult = useSearchStore((s) => s.traceResult);
  const linearCompareResult = useSearchStore((s) => s.linearCompareResult);
  const binaryCompareResult = useSearchStore((s) => s.binaryCompareResult);

  const setArrayInputText = useSearchStore((s) => s.setArrayInputText);
  const setTargetInputText = useSearchStore((s) => s.setTargetInputText);
  const applyPreset = useSearchStore((s) => s.applyPreset);
  const generateNewRandomArray = useSearchStore((s) => s.generateNewRandomArray);
  const sortCurrentArray = useSearchStore((s) => s.sortCurrentArray);
  const resetArrayToDefault = useSearchStore((s) => s.resetArrayToDefault);
  const setRandomSize = useSearchStore((s) => s.setRandomSize);
  const setRandomMin = useSearchStore((s) => s.setRandomMin);
  const setRandomMax = useSearchStore((s) => s.setRandomMax);
  const setSpeed = useSearchStore((s) => s.setSpeed);
  const nextStep = useSearchStore((s) => s.nextStep);
  const prevStep = useSearchStore((s) => s.prevStep);
  const resetSimulation = useSearchStore((s) => s.resetSimulation);
  const togglePlayPause = useSearchStore((s) => s.togglePlayPause);

  const sorted = isArraySorted(arrayValues);
  const activeStepIdx = learningMode === "compare" ? compareStepIndex : currentStepIndex;
  const maxStepIdx =
    learningMode === "compare"
      ? Math.max(linearCompareResult.steps.length, binaryCompareResult.steps.length) - 1
      : traceResult.steps.length - 1;

  const isDisabledPlay =
    learningMode === "compare"
      ? maxStepIdx < 0
      : Boolean(traceResult.error) || traceResult.steps.length === 0;

  return (
    <div className="space-y-4">
      {/* Playback Controls */}
      <div className="rounded-2xl border border-slate-200 dark:border-lab-border bg-slate-50/70 dark:bg-lab-navy/70 p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Simulation Controls
          </span>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            {activeStepIdx >= 0 ? activeStepIdx + 1 : 0} / {Math.max(0, maxStepIdx + 1)}
          </span>
        </div>

        {/* Large projector-friendly control buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={prevStep}
            disabled={activeStepIdx < 0}
            title="Previous Step (Arrow Left)"
            className="flex-1 min-w-[44px] inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-card text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>

          {learningMode !== "step" && (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={togglePlayPause}
              disabled={isDisabledPlay}
              title="Play / Pause (Space)"
              className="flex-[1.5] min-w-[92px] inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 hover:brightness-110 text-white disabled:opacity-40 disabled:pointer-events-none text-xs sm:text-sm font-extrabold shadow-lg shadow-indigo-500/25 transition-all"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Play
                </>
              )}
            </motion.button>
          )}

          <button
            type="button"
            onClick={() => nextStep()}
            disabled={isDisabledPlay || activeStepIdx >= maxStepIdx}
            title="Next Step (Arrow Right)"
            className="flex-1 min-w-[44px] inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-card text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={resetSimulation}
            title="Reset Simulation (R)"
            className="inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-card text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>

        {/* Speed slider (for Auto and Compare modes) */}
        {learningMode !== "step" && (
          <div className="pt-1">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-600 dark:text-slate-300 font-medium">
                Playback Speed
              </span>
              <span className="font-mono font-bold text-indigo-600 dark:text-indigo-300">
                {speed.toFixed(2)}x
              </span>
            </div>
            <input
              type="range"
              min={0.25}
              max={4}
              step={0.25}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              aria-label="Animation speed"
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* Array & Target Inputs */}
      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="array-input"
              className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Array Elements
            </label>
            <span
              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                sorted
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                  : "bg-amber-500/15 text-amber-600 dark:text-amber-300"
              }`}
            >
              {sorted ? "Sorted" : "Unsorted"}
            </span>
          </div>
          <textarea
            id="array-input"
            rows={2}
            value={arrayInputText}
            onChange={(e) => setArrayInputText(e.target.value)}
            placeholder="e.g. 5, 12, 18, 23, 31, 45"
            className="w-full rounded-xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-navy px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {arrayInputError && (
            <p className="mt-1 text-xs text-rose-500 font-medium">{arrayInputError}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label
              htmlFor="target-input"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1"
            >
              Target Value
            </label>
            <input
              id="target-input"
              type="text"
              inputMode="numeric"
              value={targetInputText}
              onChange={(e) => setTargetInputText(e.target.value)}
              placeholder="e.g. 52"
              className="w-full rounded-xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-navy px-3 py-2 text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {targetInputError && (
              <p className="mt-1 text-xs text-rose-500 font-medium">{targetInputError}</p>
            )}
          </div>

          <div className="flex items-end gap-2">
            <button
              type="button"
              onClick={sortCurrentArray}
              disabled={sorted}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-lab-border bg-slate-100 dark:bg-lab-card hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-45 disabled:pointer-events-none text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              Sort Array
            </button>
          </div>
        </div>
      </div>

      {/* Presets */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Example Datasets
          </span>
          <button
            type="button"
            onClick={resetArrayToDefault}
            className="text-[11px] font-medium text-indigo-600 dark:text-indigo-300 hover:underline"
          >
            Reset Array
          </button>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {PREDEFINED_EXAMPLES.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset.id)}
              title={preset.description}
              className="py-2 px-2 rounded-xl border border-slate-200 dark:border-lab-border bg-slate-50 dark:bg-lab-navy/60 hover:border-indigo-500/60 hover:bg-indigo-500/10 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Random Array Generator */}
      <div className="rounded-2xl border border-slate-200 dark:border-lab-border bg-slate-50/70 dark:bg-lab-navy/60 p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-500" />
            Random Generator
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {algorithm === "binary" ? "Auto-sorted" : "Unsorted"}
          </span>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span>Size</span>
            <span className="font-mono font-semibold">{randomSize} elements</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={randomSize}
            onChange={(e) => setRandomSize(Number(e.target.value))}
            aria-label="Random array size"
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor="min-val"
              className="block text-[11px] text-slate-500 dark:text-slate-400 mb-0.5"
            >
              Min Value
            </label>
            <input
              id="min-val"
              type="number"
              value={randomMin}
              onChange={(e) => setRandomMin(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-card px-2.5 py-1.5 text-xs font-mono"
            />
          </div>
          <div>
            <label
              htmlFor="max-val"
              className="block text-[11px] text-slate-500 dark:text-slate-400 mb-0.5"
            >
              Max Value
            </label>
            <input
              id="max-val"
              type="number"
              value={randomMax}
              onChange={(e) => setRandomMax(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-card px-2.5 py-1.5 text-xs font-mono"
            />
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={generateNewRandomArray}
          className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Generate New Array
        </motion.button>
      </div>
    </div>
  );
}
