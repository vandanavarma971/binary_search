import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowUpDown, CheckCircle2, SearchX, Sparkles, Zap } from "lucide-react";
import React, { useMemo } from "react";
import { SearchAlgorithm, SearchResult, SearchStep } from "../algorithms/searchTypes";
import { ThemeMode, useSearchStore } from "../store/searchStore";
import { isArraySorted } from "../utils/validation";

interface ArrayVisualizerProps {
  algorithm: SearchAlgorithm;
  arrayValues: number[];
  target: number;
  traceResult: SearchResult;
  activeStep: SearchStep | null;
  stepIndex: number;
  reducedMotion: boolean;
  onSortArray?: () => void;
  compact?: boolean;
  title?: string;
}

interface CellStyle {
  fill: string;
  stroke: string;
  text: string;
  indexText: string;
  badge?: string;
}

function getCellStyle(
  index: number,
  algorithm: SearchAlgorithm,
  step: SearchStep | null,
  theme: ThemeMode
): CellStyle {
  const isDark = theme === "dark";

  if (!step) {
    // Blue: unvisited elements
    return {
      fill: isDark ? "rgba(59, 130, 246, 0.22)" : "rgba(59, 130, 246, 0.14)",
      stroke: isDark ? "#38bdf8" : "#2563eb",
      text: isDark ? "#f8fafc" : "#1e3a8a",
      indexText: isDark ? "#7dd3fc" : "#2563eb",
    };
  }

  const isEliminated = step.eliminatedIndices.includes(index);
  const isCurrent = step.currentIndex === index;

  if (isCurrent) {
    if (step.status === "found") {
      // Green: target found
      return {
        fill: isDark ? "rgba(34, 197, 94, 0.34)" : "rgba(34, 197, 94, 0.24)",
        stroke: isDark ? "#4ade80" : "#16a34a",
        text: isDark ? "#f0fdf4" : "#14532d",
        indexText: isDark ? "#86efac" : "#15803d",
        badge: "MATCH",
      };
    }
    if (step.comparisonResult === "less" || step.comparisonResult === "greater") {
      // Yellow: currently inspected element
      return {
        fill: isDark ? "rgba(250, 204, 21, 0.30)" : "rgba(234, 179, 8, 0.28)",
        stroke: isDark ? "#facc15" : "#ca8a04",
        text: isDark ? "#fefce8" : "#713f12",
        indexText: isDark ? "#fde047" : "#a16207",
        badge: step.comparisonResult === "less" ? "<" : ">",
      };
    }
  }

  if (step.status === "not-found") {
    // Grey/Red for exhausted search
    return {
      fill: isDark ? "rgba(100, 116, 139, 0.16)" : "rgba(239, 68, 68, 0.08)",
      stroke: isDark ? "#f43f5e" : "#dc2626",
      text: isDark ? "#94a3b8" : "#475569",
      indexText: isDark ? "#fda4af" : "#dc2626",
    };
  }

  if (isEliminated) {
    // Grey: eliminated or previously checked elements
    return {
      fill: isDark ? "rgba(100, 116, 139, 0.14)" : "rgba(148, 163, 184, 0.18)",
      stroke: isDark ? "#475569" : "#94a3b8",
      text: isDark ? "#64748b" : "#475569",
      indexText: "#64748b",
    };
  }

  if (algorithm === "binary" && step.remainingRange) {
    const [l, r] = step.remainingRange;
    if (index < l || index > r) {
      return {
        fill: isDark ? "rgba(100, 116, 139, 0.14)" : "rgba(148, 163, 184, 0.18)",
        stroke: isDark ? "#475569" : "#94a3b8",
        text: isDark ? "#64748b" : "#475569",
        indexText: "#64748b",
      };
    }
  }

  // Blue: unvisited / still active
  return {
    fill: isDark ? "rgba(59, 130, 246, 0.22)" : "rgba(59, 130, 246, 0.16)",
    stroke: isDark ? "#38bdf8" : "#2563eb",
    text: isDark ? "#f8fafc" : "#1e3a8a",
    indexText: isDark ? "#7dd3fc" : "#2563eb",
  };
}

export const ArrayVisualizer: React.FC<ArrayVisualizerProps> = ({
  algorithm,
  arrayValues,
  target,
  traceResult,
  activeStep,
  stepIndex,
  reducedMotion,
  onSortArray,
  compact = false,
  title,
}) => {
  const theme = useSearchStore((s) => s.theme);
  const n = arrayValues.length;
  const sorted = useMemo(() => isArraySorted(arrayValues), [arrayValues]);
  const isBlockedUnsorted = algorithm === "binary" && !sorted;

  const cols = useMemo(() => {
    if (n <= 10) return Math.max(1, n);
    if (n <= 24) return compact ? 8 : 12;
    return compact ? 10 : 16;
  }, [n, compact]);

  const cellW = n > 24 ? 54 : compact ? 64 : 76;
  const cellH = n > 24 ? 50 : compact ? 54 : 64;
  const gapX = n > 24 ? 8 : 12;
  const gapY = 62;
  const padX = 26;
  const padTop = 58;
  const padBottom = 36;

  const rows = Math.max(1, Math.ceil(n / cols));
  const svgWidth = Math.max(360, padX * 2 + cols * cellW + Math.max(0, cols - 1) * gapX);
  const svgHeight = padTop + rows * cellH + Math.max(0, rows - 1) * gapY + padBottom;

  const getCoords = (idx: number) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = padX + col * (cellW + gapX);
    const y = padTop + row * (cellH + gapY);
    return { x, y, cx: x + cellW / 2, cy: y + cellH / 2 };
  };

  const transition = reducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 360, damping: 26 };

  const totalSteps = traceResult.steps.length;
  const progressPct =
    totalSteps > 0 && stepIndex >= 0
      ? Math.round(((stepIndex + 1) / totalSteps) * 100)
      : 0;

  // Percentage of search space eliminated so students feel the divide-and-conquer speed
  const eliminatedCount = activeStep ? activeStep.eliminatedIndices.length : 0;
  const eliminatedPct = n > 0 ? Math.round((eliminatedCount / n) * 100) : 0;

  const pointerGroups = useMemo(() => {
    if (n === 0 || isBlockedUnsorted) return [];
    const entries: Array<{ label: string; index: number; color: string }> = [];

    if (algorithm === "linear") {
      if (activeStep && activeStep.currentIndex >= 0) {
        entries.push({ label: "i", index: activeStep.currentIndex, color: "#a855f7" });
      }
    } else if (activeStep) {
      if (
        activeStep.left !== undefined &&
        activeStep.left >= 0 &&
        activeStep.left < n
      ) {
        entries.push({ label: "L", index: activeStep.left, color: "#a855f7" });
      }
      if (
        activeStep.mid !== undefined &&
        activeStep.mid >= 0 &&
        activeStep.mid < n
      ) {
        entries.push({ label: "M", index: activeStep.mid, color: "#eab308" });
      }
      if (
        activeStep.right !== undefined &&
        activeStep.right >= 0 &&
        activeStep.right < n
      ) {
        entries.push({ label: "R", index: activeStep.right, color: "#c084fc" });
      }
    } else {
      entries.push({ label: "L", index: 0, color: "#a855f7" });
      entries.push({ label: "R", index: n - 1, color: "#c084fc" });
    }

    const byIndex = new Map<number, Array<{ label: string; color: string }>>();
    for (const entry of entries) {
      const list = byIndex.get(entry.index) ?? [];
      list.push({ label: entry.label, color: entry.color });
      byIndex.set(entry.index, list);
    }
    return Array.from(byIndex.entries());
  }, [n, isBlockedUnsorted, algorithm, activeStep]);

  return (
    <div className="rounded-3xl border-2 border-slate-200 dark:border-indigo-500/30 bg-white/95 dark:bg-lab-surface/95 shadow-2xl shadow-indigo-500/10 overflow-hidden">
      {/* Top status bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 dark:border-lab-border bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-cyan-500/10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold tracking-wide bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm">
            <Zap className="w-3.5 h-3.5 text-yellow-300" />
            {title ?? (algorithm === "linear" ? "Linear Search" : "Binary Search")}
          </span>
          <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-200 font-semibold">
            Target:{" "}
            <strong className="font-mono text-cyan-700 dark:text-cyan-300 px-2 py-0.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30">
              {target}
            </strong>
          </span>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            n={n}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {n > 0 && activeStep && (
            <span className="font-mono px-2.5 py-1 rounded-full bg-slate-200/80 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 font-semibold">
              {eliminatedPct}% pruned
            </span>
          )}
          <span className="font-mono px-2.5 py-1 rounded-full bg-slate-100 dark:bg-lab-navy text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-lab-border">
            Step <strong>{stepIndex >= 0 ? stepIndex + 1 : 0}/{totalSteps}</strong>
          </span>
          <motion.span
            key={activeStep?.comparisonsCount ?? 0}
            initial={reducedMotion ? false : { scale: 1.18 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
            className="font-mono font-bold px-2.5 py-1 rounded-full bg-purple-600/20 text-purple-700 dark:text-purple-200 border border-purple-500/40"
          >
            Comparisons: {activeStep ? activeStep.comparisonsCount : 0}
          </motion.span>
        </div>
      </div>

      {/* Neon progress bar */}
      <div className="h-2 w-full bg-slate-200 dark:bg-[#080d1d] overflow-hidden">
        <motion.div
          initial={false}
          animate={{ width: `${progressPct}%` }}
          transition={transition}
          className={`h-full ${
            activeStep?.status === "found"
              ? "bg-gradient-to-r from-emerald-400 to-green-500"
              : activeStep?.status === "not-found"
              ? "bg-gradient-to-r from-rose-500 to-red-500"
              : "bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500"
          }`}
        />
      </div>

      {/* Main visual canvas */}
      <div className="p-4 sm:p-5 bg-lab-grid">
        {isBlockedUnsorted ? (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border-2 border-rose-500/50 bg-rose-500/10 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 backdrop-blur-sm"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-rose-700 dark:text-rose-200">
                  Unsorted Array Detected
                </h4>
                <p className="text-sm text-rose-600 dark:text-rose-200/90 mt-1">
                  Binary Search only works on arrays sorted in ascending order. Your current array is unsorted, and Search Lab never silently mutates your input.
                </p>
              </div>
            </div>
            {onSortArray && (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={onSortArray}
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white shadow-lg shadow-rose-500/25 transition-all"
              >
                <ArrowUpDown className="w-4 h-4" />
                Sort Array Ascending
              </motion.button>
            )}
          </motion.div>
        ) : n === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-8 text-center bg-white/60 dark:bg-lab-navy/60">
            <SearchX className="w-9 h-9 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
              Empty Array (0 elements)
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {activeStep
                ? activeStep.explanation
                : "Step forward or press Play to observe how the algorithm handles an empty array."}
            </p>
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-auto max-h-[440px] select-none"
              role="img"
              aria-label={`Array visualization for ${algorithm} search`}
            >
              <defs>
                <filter id="glow-yellow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="glow-green" x="-35%" y="-35%" width="170%" height="170%">
                  <feGaussianBlur stdDeviation="5.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Active Binary Search interval capsule */}
              {algorithm === "binary" &&
                activeStep?.remainingRange &&
                activeStep.status !== "not-found" && (() => {
                  const [l, r] = activeStep.remainingRange;
                  const segments: Array<{ row: number; startCol: number; endCol: number }> = [];
                  for (let idx = l; idx <= r; idx++) {
                    const row = Math.floor(idx / cols);
                    const col = idx % cols;
                    const existing = segments.find((s) => s.row === row);
                    if (existing) {
                      existing.endCol = Math.max(existing.endCol, col);
                    } else {
                      segments.push({ row, startCol: col, endCol: col });
                    }
                  }
                  return segments.map((seg) => {
                    const x = padX + seg.startCol * (cellW + gapX) - 6;
                    const y = padTop + seg.row * (cellH + gapY) - 6;
                    const w =
                      (seg.endCol - seg.startCol + 1) * cellW +
                      (seg.endCol - seg.startCol) * gapX +
                      12;
                    const h = cellH + 12;
                    return (
                      <motion.rect
                        key={`range-${seg.row}`}
                        initial={false}
                        animate={{ x, y, width: w, height: h }}
                        transition={transition}
                        rx={16}
                        fill="rgba(56, 189, 248, 0.08)"
                        stroke="#38bdf8"
                        strokeDasharray="6 4"
                        strokeWidth={2}
                      />
                    );
                  });
                })()}

              {/* Array Elements */}
              {arrayValues.map((value, idx) => {
                const { x, y, cx, cy } = getCoords(idx);
                const style = getCellStyle(idx, algorithm, activeStep, theme);
                const isInspecting = activeStep?.currentIndex === idx;
                const isFound = isInspecting && activeStep?.status === "found";

                return (
                  <g
                    key={idx}
                    filter={
                      isFound
                        ? "url(#glow-green)"
                        : isInspecting
                        ? "url(#glow-yellow)"
                        : undefined
                    }
                  >
                    {/* Celebratory animated halo ring when target is found */}
                    {isFound && !reducedMotion && (
                      <motion.rect
                        x={x - 5}
                        y={y - 5}
                        width={cellW + 10}
                        height={cellH + 10}
                        rx={15}
                        fill="none"
                        stroke="#4ade80"
                        strokeWidth={2.5}
                        initial={{ opacity: 0.9, scale: 0.96 }}
                        animate={{ opacity: [0.9, 0.25, 0.9], scale: [1, 1.07, 1] }}
                        transition={{ duration: 1.4, repeat: Infinity }}
                        style={{ transformOrigin: `${cx}px ${cy}px` }}
                      />
                    )}

                    <motion.rect
                      x={x}
                      y={y}
                      width={cellW}
                      height={cellH}
                      rx={12}
                      initial={reducedMotion ? false : { opacity: 0, y: y + 10 }}
                      animate={{
                        opacity: 1,
                        y,
                        fill: style.fill,
                        stroke: style.stroke,
                        scale: isFound ? 1.08 : isInspecting ? 1.05 : 1,
                      }}
                      transition={transition}
                      style={{ transformOrigin: `${cx}px ${cy}px` }}
                      strokeWidth={isInspecting ? 3 : 1.8}
                    />

                    {/* Element value */}
                    <text
                      x={cx}
                      y={cy + 6}
                      textAnchor="middle"
                      className="font-mono font-extrabold"
                      fill={style.text}
                      fontSize={n > 24 ? 13 : 17}
                    >
                      {value}
                    </text>

                    {/* Index label */}
                    <text
                      x={cx}
                      y={y + cellH + 18}
                      textAnchor="middle"
                      className="font-mono font-semibold"
                      fill={style.indexText}
                      fontSize={11}
                    >
                      [{idx}]
                    </text>

                    {/* Comparison badge */}
                    {isInspecting && style.badge && (
                      <motion.g
                        initial={reducedMotion ? false : { scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={transition}
                        style={{ transformOrigin: `${x + cellW - 18}px ${y - 2}px` }}
                      >
                        <rect
                          x={x + cellW - 42}
                          y={y - 12}
                          width={44}
                          height={20}
                          rx={10}
                          fill={isFound ? "#16a34a" : "#d97706"}
                        />
                        <text
                          x={x + cellW - 20}
                          y={y + 2}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize={10}
                          className="font-mono font-extrabold"
                        >
                          {style.badge === "MATCH" ? "== OK" : `${style.badge} ${target}`}
                        </text>
                      </motion.g>
                    )}
                  </g>
                );
              })}

              {/* Animated Pointers (L, M, R, i) */}
              {pointerGroups.map(([idx, pointers]) => {
                const { cx, y } = getCoords(idx);
                const labelText = pointers.map((p) => p.label).join("/");
                const badgeWidth = Math.max(26, labelText.length * 10 + 14);
                const primaryColor = pointers.some((p) => p.label === "M")
                  ? "#eab308"
                  : "#9333ea";

                return (
                  <motion.g
                    key={`ptr-${labelText}`}
                    initial={false}
                    animate={{ x: cx, y: y - 26 }}
                    transition={transition}
                  >
                    <rect
                      x={-badgeWidth / 2}
                      y={-19}
                      width={badgeWidth}
                      height={22}
                      rx={8}
                      fill={primaryColor}
                    />
                    <text
                      x={0}
                      y={-4}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize={11.5}
                      className="font-mono font-extrabold"
                    >
                      {labelText}
                    </text>
                    <polygon points="-5,3 5,3 0,10" fill={primaryColor} />
                  </motion.g>
                );
              })}
            </svg>
          </div>
        )}

        {/* Live Animated Comparison Callout */}
        <AnimatePresence mode="wait">
          {!isBlockedUnsorted && activeStep && (
            <motion.div
              key={`${activeStep.stepNumber}-${activeStep.status}`}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className={`mt-3 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm border-2 ${
                activeStep.status === "found"
                  ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-800 dark:text-emerald-200"
                  : activeStep.status === "not-found"
                  ? "bg-rose-500/15 border-rose-500/50 text-rose-800 dark:text-rose-200"
                  : "bg-amber-500/15 border-amber-400/50 text-amber-900 dark:text-amber-100"
              }`}
            >
              <div className="flex items-center gap-2 font-bold">
                {activeStep.status === "found" ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : activeStep.status === "not-found" ? (
                  <SearchX className="w-5 h-5 text-rose-500 shrink-0" />
                ) : (
                  <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
                )}
                <span>{activeStep.action}</span>
              </div>
              {algorithm === "binary" &&
                activeStep.left !== undefined &&
                activeStep.right !== undefined && (
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-purple-500/20 text-purple-800 dark:text-purple-200 border border-purple-500/30">
                    L={activeStep.left}
                    {activeStep.mid !== undefined ? ` | M=${activeStep.mid}` : ""}
                    {` | R=${activeStep.right}`}
                  </span>
                )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Color Legend */}
        <div className="mt-3.5 pt-3 border-t border-slate-200 dark:border-lab-border flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-sky-500/40 border border-sky-400" />
            Unvisited
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-yellow-400/45 border border-yellow-400" />
            Inspecting
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-500/45 border border-emerald-400" />
            Found
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-slate-500/30 border border-slate-500" />
            Eliminated
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-rose-500/35 border border-rose-500" />
            Not Found / Warning
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-purple-600" />
            Pointers (L / M / R / i)
          </span>
        </div>
      </div>
    </div>
  );
};
