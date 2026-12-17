import { GitCompare, ShieldAlert, Zap } from "lucide-react";
import { ALGORITHM_COMPLEXITY } from "../algorithms/complexity";
import { SearchResult } from "../algorithms/searchTypes";
import { getActiveStep } from "../store/searchStore";
import { ArrayVisualizer } from "./ArrayVisualizer";
import { ComplexityChart } from "./ComplexityChart";

interface ComparisonPanelProps {
  arrayValues: number[];
  target: number;
  linearResult: SearchResult;
  binaryResult: SearchResult;
  compareStepIndex: number;
  reducedMotion: boolean;
  onSortArray: () => void;
}

export function ComparisonPanel({
  arrayValues,
  target,
  linearResult,
  binaryResult,
  compareStepIndex,
  reducedMotion,
  onSortArray,
}: ComparisonPanelProps) {
  const linearStep = getActiveStep(
    linearResult.steps,
    Math.min(compareStepIndex, linearResult.steps.length - 1)
  );
  const binaryStep = getActiveStep(
    binaryResult.steps,
    Math.min(compareStepIndex, binaryResult.steps.length - 1)
  );

  const comparisonDiff =
    !binaryResult.error && linearResult.comparisons > 0
      ? linearResult.comparisons - binaryResult.comparisons
      : null;

  return (
    <div className="space-y-4">
      {/* Side-by-side animated visualizers */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ArrayVisualizer
          algorithm="linear"
          title="Linear Search (Sequential)"
          arrayValues={arrayValues}
          target={target}
          traceResult={linearResult}
          activeStep={linearStep}
          stepIndex={Math.min(compareStepIndex, linearResult.steps.length - 1)}
          reducedMotion={reducedMotion}
          compact
        />
        <ArrayVisualizer
          algorithm="binary"
          title="Binary Search (Divide & Conquer)"
          arrayValues={arrayValues}
          target={target}
          traceResult={binaryResult}
          activeStep={binaryStep}
          stepIndex={Math.min(compareStepIndex, binaryResult.steps.length - 1)}
          reducedMotion={reducedMotion}
          onSortArray={onSortArray}
          compact
        />
      </div>

      {/* Measured Comparison Delta */}
      <div className="rounded-2xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-surface p-4 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          <GitCompare className="w-4 h-4 text-purple-500" />
          Measured Comparisons on Current Dataset (n = {arrayValues.length})
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className="rounded-xl p-3 bg-cyan-500/10 border border-cyan-500/30">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Linear Search (Total)
            </div>
            <div className="text-2xl font-mono font-bold text-cyan-600 dark:text-cyan-300 mt-0.5">
              {linearResult.comparisons}
            </div>
            <div className="text-[11px] text-slate-500">
              {linearResult.steps.length} trace step(s)
            </div>
          </div>

          <div className="rounded-xl p-3 bg-indigo-500/10 border border-indigo-500/30">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Binary Search (Total)
            </div>
            <div className="text-2xl font-mono font-bold text-indigo-600 dark:text-indigo-300 mt-0.5">
              {binaryResult.error ? "N/A" : binaryResult.comparisons}
            </div>
            <div className="text-[11px] text-slate-500">
              {binaryResult.error
                ? "Requires sorted array"
                : `${binaryResult.steps.length} trace step(s)`}
            </div>
          </div>

          <div className="rounded-xl p-3 bg-purple-500/10 border border-purple-500/30">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Comparison Difference
            </div>
            <div className="text-2xl font-mono font-bold text-purple-600 dark:text-purple-300 mt-0.5">
              {comparisonDiff === null
                ? "—"
                : comparisonDiff > 0
                ? `${comparisonDiff} fewer`
                : comparisonDiff === 0
                ? "Tie (0)"
                : `${Math.abs(comparisonDiff)} more`}
            </div>
            <div className="text-[11px] text-slate-500">
              Binary vs Linear comparisons
            </div>
          </div>
        </div>

        {/* Complexity comparison table */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-lab-border text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-3 font-semibold">Algorithm</th>
                <th className="py-2 px-3 font-semibold">Best</th>
                <th className="py-2 px-3 font-semibold">Average</th>
                <th className="py-2 px-3 font-semibold">Worst</th>
                <th className="py-2 px-3 font-semibold">Space</th>
                <th className="py-2 pl-3 font-semibold">Sorted Required?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-lab-border">
              {(["linear", "binary"] as const).map((alg) => {
                const info = ALGORITHM_COMPLEXITY[alg];
                return (
                  <tr key={alg}>
                    <td className="py-2.5 pr-3 font-bold text-slate-800 dark:text-white">
                      {info.name}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-emerald-600 dark:text-emerald-300">
                      {info.bestCase}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-amber-600 dark:text-amber-300">
                      {info.averageCase}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-rose-600 dark:text-rose-300">
                      {info.worstCase}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-cyan-600 dark:text-cyan-300">
                      {info.spaceComplexity}
                    </td>
                    <td className="py-2.5 pl-3">
                      {info.requiresSorted ? "Yes (Ascending)" : "No"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl p-3 bg-emerald-500/10 border border-emerald-500/25 flex items-start gap-2.5">
            <Zap className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-emerald-700 dark:text-emerald-300">
                Why Binary Search Wins on Large Sorted Data
              </div>
              <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                Every single comparison cuts the remaining search space in half. Doubling an array from 500 to 1,000 elements adds only <strong>1 extra comparison</strong> for Binary Search, whereas Linear Search can need <strong>500 extra comparisons</strong>.
              </p>
            </div>
          </div>

          <div className="rounded-xl p-3 bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-amber-700 dark:text-amber-300">
                Why Linear Search Works on Unsorted Data
              </div>
              <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                Linear Search inspects elements one by one without making assumptions about order. If data is unsorted and only searched once, sorting first costs O(n log n) — more work than running Linear Search directly!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Theoretical Complexity Chart */}
      <ComplexityChart />
    </div>
  );
}
