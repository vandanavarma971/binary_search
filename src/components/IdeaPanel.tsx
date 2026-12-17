import { ChevronDown, ChevronUp, Lightbulb } from "lucide-react";
import { useState } from "react";

const CONCEPTS = [
  {
    term: "What is searching?",
    detail:
      "Searching is the process of locating a specific item (or verifying its absence) inside a collection of elements such as an array.",
  },
  {
    term: "Why is searching important?",
    detail:
      "Nearly every application — contact books, databases, search engines, and inventories — spends significant time finding records quickly.",
  },
  {
    term: "Target element",
    detail:
      "The exact value we are looking for in the array (for example, searching for 52).",
  },
  {
    term: "Index",
    detail:
      "The zero-based position of an element in an array (0 is the first item, n - 1 is the last item).",
  },
  {
    term: "Comparison",
    detail:
      "Checking one element A[i] against the target (<, =, or >). Counting comparisons measures how much work a search algorithm performs.",
  },
  {
    term: "Sorted array",
    detail:
      "An array whose elements are ordered from smallest to largest (A[0] <= A[1] <= ... <= A[n-1]). Sorting unlocks Binary Search.",
  },
  {
    term: "Why algorithms matter",
    detail:
      "On 1,000,000 sorted items, Linear Search may need 1,000,000 comparisons while Binary Search needs at most 20!",
  },
];

export function IdeaPanel() {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-surface shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between px-4 py-3 bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-cyan-500/10 hover:from-amber-500/15 hover:to-cyan-500/15 transition-colors text-left"
      >
        <span className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-white">
          <Lightbulb className="w-4 h-4 text-amber-500" />
          The Idea: What Is Searching?
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-slate-500" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-500" />
        )}
      </button>

      {open && (
        <div className="p-4 space-y-2.5 border-t border-slate-200 dark:border-lab-border text-xs leading-relaxed">
          {CONCEPTS.map((c) => (
            <div
              key={c.term}
              className="rounded-xl p-2.5 bg-slate-50 dark:bg-lab-navy/70 border border-slate-200/80 dark:border-lab-border"
            >
              <div className="font-bold text-indigo-600 dark:text-indigo-300">
                {c.term}
              </div>
              <div className="text-slate-600 dark:text-slate-300 mt-0.5">
                {c.detail}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
