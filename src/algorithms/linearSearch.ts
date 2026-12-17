import { SearchResult, SearchStep } from "./searchTypes";

/**
 * Generates a complete step-by-step execution trace for Linear Search.
 * Works on both sorted and unsorted arrays.
 */
export function linearSearchTrace(arr: number[], target: number): SearchResult {
  const steps: SearchStep[] = [];
  const n = arr.length;

  if (n === 0) {
    steps.push({
      algorithm: "linear",
      stepNumber: 1,
      currentIndex: -1,
      currentValue: null,
      target,
      comparisonResult: "none",
      isComparison: false,
      comparisonsCount: 0,
      action: "Terminate: array is empty",
      explanation: `Step 1: The input array is empty (length 0), so no elements can be inspected. Linear Search terminates immediately and returns -1 (NOT FOUND).`,
      status: "not-found",
      checkedIndices: [],
      eliminatedIndices: [],
      activeLine: 7,
      formulaHighlight: "linear-not-found",
    });

    return {
      algorithm: "linear",
      found: false,
      foundIndex: -1,
      comparisons: 0,
      elementsExamined: 0,
      steps,
    };
  }

  const checked: number[] = [];

  for (let i = 0; i < n; i++) {
    const val = arr[i];
    const comparisonsCount = i + 1;
    const isMatch = val === target;
    const comparisonResult = isMatch ? "equal" : val < target ? "less" : "greater";

    if (isMatch) {
      steps.push({
        algorithm: "linear",
        stepNumber: steps.length + 1,
        currentIndex: i,
        currentValue: val,
        target,
        comparisonResult: "equal",
        isComparison: true,
        comparisonsCount,
        action: `Found target ${target} at index ${i}`,
        explanation: `Step ${steps.length + 1}: Inspecting index ${i}. The value ${val} equals target ${target} (A[${i}] = ${target}). Target FOUND at index ${i} after ${comparisonsCount} comparison${comparisonsCount === 1 ? "" : "s"}!`,
        status: "found",
        remainingRange: [i, n - 1],
        checkedIndices: [...checked],
        eliminatedIndices: [...checked],
        activeLine: 4,
        formulaHighlight: "linear-found",
      });

      return {
        algorithm: "linear",
        found: true,
        foundIndex: i,
        comparisons: comparisonsCount,
        elementsExamined: comparisonsCount,
        steps,
      };
    }

    const relationText = val < target ? "smaller than" : "greater than";
    const nextText =
      i + 1 < n
        ? `Therefore, Linear Search marks index ${i} as checked and moves to index ${i + 1}.`
        : `No more elements remain after index ${i}.`;

    steps.push({
      algorithm: "linear",
      stepNumber: steps.length + 1,
      currentIndex: i,
      currentValue: val,
      target,
      comparisonResult,
      isComparison: true,
      comparisonsCount,
      action: `Compare A[${i}] (${val}) with ${target} → mismatch`,
      explanation: `Step ${steps.length + 1}: The algorithm is currently checking index ${i}. The value is ${val}, which is ${relationText} the target ${target}. ${nextText}`,
      status: "searching",
      remainingRange: [i, n - 1],
      nextRemainingRange: i + 1 < n ? [i + 1, n - 1] : undefined,
      checkedIndices: [...checked],
      eliminatedIndices: [...checked],
      activeLine: 3,
      formulaHighlight: "linear-compare",
    });

    checked.push(i);
  }

  steps.push({
    algorithm: "linear",
    stepNumber: steps.length + 1,
    currentIndex: -1,
    currentValue: null,
    target,
    comparisonResult: "none",
    isComparison: false,
    comparisonsCount: n,
    action: `End of array reached — target ${target} not found`,
    explanation: `Step ${steps.length + 1}: All ${n} elements (indices 0 to ${n - 1}) have been checked without finding ${target}. The loop exits and Linear Search returns -1 (NOT FOUND).`,
    status: "not-found",
    checkedIndices: [...checked],
    eliminatedIndices: [...checked],
    activeLine: 7,
    formulaHighlight: "linear-not-found",
  });

  return {
    algorithm: "linear",
    found: false,
    foundIndex: -1,
    comparisons: n,
    elementsExamined: n,
    steps,
  };
}
