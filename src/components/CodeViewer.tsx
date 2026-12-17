import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import { useState } from "react";
import { SearchAlgorithm, SearchStep } from "../algorithms/searchTypes";

interface CodeViewerProps {
  algorithm: SearchAlgorithm;
  activeStep: SearchStep | null;
}

const LINEAR_TS_LINES = [
  "function linearSearch(arr, target) {",
  "  for (let i = 0; i < arr.length; i++) {",
  "    if (arr[i] === target) {",
  "      return i;",
  "    }",
  "  }",
  "  return -1;",
  "}",
];

const LINEAR_PSEUDO_LINES = [
  "LINEAR_SEARCH(A, target)",
  "  FOR i <- 0 TO length(A) - 1 DO",
  "    IF A[i] = target THEN",
  "      RETURN i   // Found!",
  "    END IF",
  "  END FOR",
  "  RETURN -1      // Not found",
  "END",
];

const BINARY_TS_LINES = [
  "function binarySearch(arr, target) {",
  "  let left = 0;",
  "  let right = arr.length - 1;",
  "",
  "  while (left <= right) {",
  "    const mid = Math.floor((left + right) / 2);",
  "",
  "    if (arr[mid] === target) {",
  "      return mid;",
  "    }",
  "",
  "    if (arr[mid] < target) {",
  "      left = mid + 1;",
  "    } else {",
  "      right = mid - 1;",
  "    }",
  "  }",
  "",
  "  return -1;",
  "}",
];

const BINARY_PSEUDO_LINES = [
  "BINARY_SEARCH(A, target)",
  "  left <- 0",
  "  right <- length(A) - 1",
  "",
  "  WHILE left <= right DO",
  "    mid <- floor((left + right) / 2)",
  "",
  "    IF A[mid] = target THEN",
  "      RETURN mid   // Found!",
  "    END IF",
  "",
  "    IF A[mid] < target THEN",
  "      left <- mid + 1",
  "    ELSE",
  "      right <- mid - 1",
  "    END IF",
  "  END WHILE",
  "",
  "  RETURN -1        // Not found",
  "END",
];

export function CodeViewer({ algorithm, activeStep }: CodeViewerProps) {
  const [dialect, setDialect] = useState<"typescript" | "pseudocode">("typescript");

  const lines =
    algorithm === "linear"
      ? dialect === "typescript"
        ? LINEAR_TS_LINES
        : LINEAR_PSEUDO_LINES
      : dialect === "typescript"
      ? BINARY_TS_LINES
      : BINARY_PSEUDO_LINES;

  const activeLine = activeStep?.activeLine ?? null;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-lab-border bg-white/95 dark:bg-lab-surface/95 shadow-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 dark:border-lab-border bg-slate-50/80 dark:bg-lab-card/80">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
          <Code2 className="w-4 h-4 text-cyan-400" />
          Execution Code
        </div>
        <div className="flex rounded-xl bg-slate-200/80 dark:bg-[#080d1d] p-0.5 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setDialect("typescript")}
            className={`px-2.5 py-1 rounded-lg transition-colors ${
              dialect === "typescript"
                ? "bg-white dark:bg-gradient-to-r dark:from-indigo-600 dark:to-cyan-500 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            TypeScript
          </button>
          <button
            type="button"
            onClick={() => setDialect("pseudocode")}
            className={`px-2.5 py-1 rounded-lg transition-colors ${
              dialect === "pseudocode"
                ? "bg-white dark:bg-gradient-to-r dark:from-indigo-600 dark:to-cyan-500 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            Pseudocode
          </button>
        </div>
      </div>

      <div className="p-3 overflow-x-auto font-mono text-xs leading-relaxed">
        {lines.map((line, index) => {
          const lineNumber = index + 1;
          const isHighlighted = activeLine === lineNumber;

          return (
            <div
              key={lineNumber}
              className={`relative flex items-center rounded-lg px-2 py-0.5 transition-colors ${
                isHighlighted
                  ? activeStep?.status === "found"
                    ? "text-emerald-800 dark:text-emerald-100 font-bold"
                    : activeStep?.status === "not-found"
                    ? "text-rose-800 dark:text-rose-100 font-bold"
                    : "text-amber-900 dark:text-amber-100 font-bold"
                  : "text-slate-700 dark:text-slate-300"
              }`}
            >
              {isHighlighted && (
                <motion.span
                  layoutId={`active-code-line-${algorithm}`}
                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  className={`absolute inset-0 rounded-lg -z-0 border-l-4 ${
                    activeStep?.status === "found"
                      ? "bg-emerald-500/20 border-emerald-400"
                      : activeStep?.status === "not-found"
                      ? "bg-rose-500/20 border-rose-400"
                      : "bg-amber-400/20 border-amber-400"
                  }`}
                />
              )}
              <span className="relative z-10 w-6 shrink-0 select-none text-[10px] text-slate-400 dark:text-slate-500">
                {lineNumber}
              </span>
              <pre className="relative z-10 whitespace-pre">{line || " "}</pre>
            </div>
          );
        })}
      </div>
    </div>
  );
}
