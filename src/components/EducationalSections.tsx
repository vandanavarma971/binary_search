import { Briefcase, CheckCircle2, HelpCircle, RotateCcw, XCircle } from "lucide-react";
import { useState } from "react";

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "unsorted",
    question: "Which searching algorithm works on an unsorted array?",
    options: [
      "Linear Search",
      "Binary Search",
      "Both work identically on unsorted arrays",
      "Neither works without hashing",
    ],
    correctIndex: 0,
    explanation:
      "Linear Search inspects elements sequentially from index 0, so it requires no ordering. Binary Search relies on sorted order to safely discard half the array.",
  },
  {
    id: "linear-complexity",
    question: "What is the worst-case time complexity of Linear Search?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
    correctIndex: 2,
    explanation:
      "In the worst case (target is at the last index or absent), Linear Search must inspect all n elements, giving O(n).",
  },
  {
    id: "sorted-reason",
    question: "Why must Binary Search use a sorted array?",
    options: [
      "To avoid using array indices",
      "So comparing A[mid] with target guarantees which half can be eliminated",
      "Because JavaScript arrays only support midpoints when sorted",
      "To make space complexity O(n)",
    ],
    correctIndex: 1,
    explanation:
      "Sorted order ensures every element left of mid is <= A[mid] and every element right of mid is >= A[mid], which justifies discarding an entire half.",
  },
  {
    id: "mid-meaning",
    question: "What does the middle pointer (mid) represent in Binary Search?",
    options: [
      "The largest element in the array",
      "The center index of the current [left, right] search interval",
      "The average value of all array elements",
      "The number of comparisons performed so far",
    ],
    correctIndex: 1,
    explanation:
      "mid = floor((left + right) / 2) is the midpoint index between the current left and right boundaries.",
  },
  {
    id: "binary-terminate",
    question: "When does iterative Binary Search terminate if the target is NOT found?",
    options: [
      "When mid equals 0",
      "When left becomes greater than right (left > right)",
      "After exactly n / 2 iterations",
      "When A[0] === target",
    ],
    correctIndex: 1,
    explanation:
      "When left > right, the active interval [left, right] has shrunk to empty, proving the target is not in the array.",
  },
];

const REAL_WORLD_CASES = [
  {
    title: "Contact Lists",
    recommended: "Binary Search",
    badgeColor: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/30",
    description:
      "Contacts are stored alphabetically by name. Jumping straight to the middle letter avoids scanning hundreds of friends one by one.",
  },
  {
    title: "Student Databases",
    recommended: "Binary Search / Indexed",
    badgeColor: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/30",
    description:
      "Records sorted by Student ID let registrars locate a transcript among 50,000 students in ~16 comparisons instead of 50,000.",
  },
  {
    title: "Library Catalogues",
    recommended: "Binary Search",
    badgeColor: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/30",
    description:
      "Call numbers and ISBN shelves are ordered sequentially, allowing librarians and systems to narrow down aisles by halving ranges.",
  },
  {
    title: "Product Inventories",
    recommended: "Depends on Order",
    badgeColor: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border-cyan-500/30",
    description:
      "Small daily shopping carts or freshly scanned unsorted pallets use Linear Search; sorted SKU warehouses use Binary Search.",
  },
  {
    title: "Phone Directories",
    recommended: "Binary Search",
    badgeColor: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/30",
    description:
      "The classic real-world analogy: opening a dictionary or phone book near the middle and discarding half the pages at each step.",
  },
  {
    title: "Sorted Databases & Logs",
    recommended: "Binary Search",
    badgeColor: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30",
    description:
      "Timestamped server logs are naturally sorted chronologically, making Binary Search ideal for pinpointing when an error first began.",
  },
];

export function EducationalSections() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Knowledge Check Quiz */}
      <section className="rounded-2xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-surface shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 dark:border-lab-border bg-slate-50/70 dark:bg-lab-card/60 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            <HelpCircle className="w-4 h-4 text-purple-500" />
            Knowledge Check
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-600 dark:text-slate-300">
              Score: {correctCount}/{QUIZ_QUESTIONS.length}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setSelectedAnswers({})}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-300 hover:underline"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Quiz
              </button>
            )}
          </div>
        </div>

        <div className="p-4 space-y-4">
          {QUIZ_QUESTIONS.map((q, qIdx) => {
            const picked = selectedAnswers[q.id];
            const isAnswered = picked !== undefined;
            const isCorrect = picked === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl p-3.5 bg-slate-50/80 dark:bg-lab-navy/60 border border-slate-200 dark:border-lab-border space-y-2"
              >
                <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {qIdx + 1}. {q.question}
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = picked === optIdx;
                    const showCorrect = isAnswered && optIdx === q.correctIndex;
                    const showWrong = isAnswered && isSelected && !isCorrect;

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({
                            ...prev,
                            [q.id]: optIdx,
                          }))
                        }
                        className={`text-left text-xs px-3 py-2 rounded-lg border transition-colors flex items-center justify-between gap-2 ${
                          showCorrect
                            ? "bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-semibold"
                            : showWrong
                            ? "bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-200"
                            : "bg-white dark:bg-lab-card border-slate-200 dark:border-lab-border text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                        }`}
                      >
                        <span>{opt}</span>
                        {showCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                        {showWrong && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p
                    className={`text-xs leading-relaxed pt-1 ${
                      isCorrect
                        ? "text-emerald-700 dark:text-emerald-300"
                        : "text-amber-700 dark:text-amber-300"
                    }`}
                  >
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Real-World Applications */}
      <section className="rounded-2xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-surface shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 dark:border-lab-border bg-slate-50/70 dark:bg-lab-card/60 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          <Briefcase className="w-4 h-4 text-cyan-500" />
          Real-World Searching Applications
        </div>

        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {REAL_WORLD_CASES.map((item) => (
            <div
              key={item.title}
              className="rounded-xl p-3.5 bg-slate-50/80 dark:bg-lab-navy/60 border border-slate-200 dark:border-lab-border flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div>
                <span
                  className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full border ${item.badgeColor}`}
                >
                  {item.recommended}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
