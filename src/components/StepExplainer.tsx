import { BookOpenCheck, Calculator } from "lucide-react";
import { SearchAlgorithm, SearchStep } from "../algorithms/searchTypes";
import { MathFormula } from "./MathFormula";

interface StepExplainerProps {
  algorithm: SearchAlgorithm;
  activeStep: SearchStep | null;
  target: number;
  showExplanation: boolean;
  onToggleExplanation?: () => void;
}

export function StepExplainer({
  algorithm,
  activeStep,
  target,
  showExplanation,
  onToggleExplanation,
}: StepExplainerProps) {
  const highlight = activeStep?.formulaHighlight;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-surface shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 dark:border-lab-border bg-slate-50/70 dark:bg-lab-card/60">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          <BookOpenCheck className="w-4 h-4 text-yellow-500" />
          Live Step Explanation & Math
        </div>
        {onToggleExplanation && (
          <button
            type="button"
            onClick={onToggleExplanation}
            className="text-xs font-medium text-indigo-600 dark:text-indigo-300 hover:underline"
          >
            {showExplanation ? "Hide" : "Show"}
          </button>
        )}
      </div>

      {showExplanation && (
        <div className="p-4 space-y-4">
          {/* Plain-language explanation */}
          <div className="rounded-xl p-3.5 bg-slate-50 dark:bg-lab-navy/80 border border-slate-200 dark:border-lab-border text-sm leading-relaxed text-slate-800 dark:text-slate-100">
            {activeStep ? (
              activeStep.explanation
            ) : (
              <span>
                Press <strong>Next Step</strong> or <strong>Play</strong> to start inspecting how{" "}
                <strong>{algorithm === "linear" ? "Linear Search" : "Binary Search"}</strong>{" "}
                searches for <code className="font-mono font-bold">{target}</code>.
              </span>
            )}
          </div>

          {/* Synchronized Mathematical Formulas (KaTeX) */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Calculator className="w-3.5 h-3.5 text-purple-500" />
              Mathematical Step State
            </div>

            {algorithm === "linear" ? (
              <div className="space-y-2 text-xs sm:text-sm">
                <div
                  className={`p-2.5 rounded-xl border transition-colors ${
                    highlight === "linear-compare" || highlight === "linear-found"
                      ? "border-amber-500/60 bg-amber-500/10"
                      : "border-slate-200 dark:border-lab-border bg-slate-50/50 dark:bg-lab-navy/40"
                  }`}
                >
                  <div className="text-slate-600 dark:text-slate-300 mb-1">
                    Sequential equality test:
                  </div>
                  <div className="text-center py-1 text-slate-900 dark:text-white">
                    <MathFormula latex={"A[i] = target"} displayMode />
                  </div>
                  {activeStep && activeStep.currentIndex >= 0 && (
                    <div className="mt-1 font-mono text-xs text-center text-indigo-600 dark:text-indigo-300">
                      A[{activeStep.currentIndex}] = {activeStep.currentValue}{" "}
                      {activeStep.comparisonResult === "equal" ? "==" : "!="} {target}
                    </div>
                  )}
                </div>

                <div className="p-2.5 rounded-xl border border-slate-200 dark:border-lab-border bg-slate-50/50 dark:bg-lab-navy/40 flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Time Complexity
                  </span>
                  <MathFormula latex={"T(n) = O(n)"} />
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-xs sm:text-sm">
                {/* Midpoint formula */}
                <div
                  className={`p-2.5 rounded-xl border transition-colors ${
                    activeStep && activeStep.mid !== undefined
                      ? "border-indigo-500/50 bg-indigo-500/10"
                      : "border-slate-200 dark:border-lab-border bg-slate-50/50 dark:bg-lab-navy/40"
                  }`}
                >
                  <div className="text-center text-slate-900 dark:text-white">
                    <MathFormula
                      latex={"mid = \\left\\lfloor \\frac{left + right}{2} \\right\\rfloor"}
                      displayMode
                    />
                  </div>
                  {activeStep &&
                    activeStep.left !== undefined &&
                    activeStep.right !== undefined &&
                    activeStep.mid !== undefined && (
                      <div className="text-center font-mono text-xs text-indigo-600 dark:text-indigo-300 mt-1">
                        mid = floor(({activeStep.left} + {activeStep.right}) / 2) = {activeStep.mid}
                      </div>
                    )}
                </div>

                {/* Branch conditions */}
                <div className="grid grid-cols-1 gap-1.5">
                  <div
                    className={`px-3 py-2 rounded-xl border flex items-center justify-between transition-colors ${
                      highlight === "binary-equal"
                        ? "border-emerald-500 bg-emerald-500/15"
                        : "border-slate-200 dark:border-lab-border opacity-75"
                    }`}
                  >
                    <MathFormula latex={"A[mid] = target"} />
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                      Found at mid
                    </span>
                  </div>

                  <div
                    className={`px-3 py-2 rounded-xl border flex items-center justify-between transition-colors ${
                      highlight === "binary-less"
                        ? "border-amber-500 bg-amber-500/15"
                        : "border-slate-200 dark:border-lab-border opacity-75"
                    }`}
                  >
                    <MathFormula latex={"A[mid] < target"} />
                    <MathFormula latex={"left = mid + 1"} />
                  </div>

                  <div
                    className={`px-3 py-2 rounded-xl border flex items-center justify-between transition-colors ${
                      highlight === "binary-greater"
                        ? "border-amber-500 bg-amber-500/15"
                        : "border-slate-200 dark:border-lab-border opacity-75"
                    }`}
                  >
                    <MathFormula latex={"A[mid] > target"} />
                    <MathFormula latex={"right = mid - 1"} />
                  </div>
                </div>

                <div className="p-2.5 rounded-xl border border-slate-200 dark:border-lab-border bg-slate-50/50 dark:bg-lab-navy/40 flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Time Complexity
                  </span>
                  <MathFormula latex={"T(n) = O(\\log n)"} />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
