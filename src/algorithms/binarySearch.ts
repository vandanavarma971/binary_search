import { isArraySorted } from "../utils/validation";
import { SearchResult, SearchStep } from "./searchTypes";

/**
 * Generates a complete step-by-step execution trace for iterative Binary Search.
 * Requires a non-decreasingly sorted array; returns an error if unsorted.
 */
export function binarySearchTrace(arr: number[], target: number): SearchResult {
  const steps: SearchStep[] = [];
  const n = arr.length;

  if (!isArraySorted(arr)) {
    return {
      algorithm: "binary",
      found: false,
      foundIndex: -1,
      comparisons: 0,
      elementsExamined: 0,
      steps: [],
      error:
        "Binary Search requires a sorted array in ascending order. Please sort the array before running Binary Search.",
    };
  }

  if (n === 0) {
    steps.push({
      algorithm: "binary",
      stepNumber: 1,
      left: 0,
      right: -1,
      currentIndex: -1,
      currentValue: null,
      target,
      comparisonResult: "none",
      isComparison: false,
      comparisonsCount: 0,
      action: "Terminate: array is empty (left > right)",
      explanation: `Step 1: The input array is empty (left = 0, right = -1). Since left > right immediately, the while loop does not run and Binary Search returns -1 (NOT FOUND).`,
      status: "not-found",
      checkedIndices: [],
      eliminatedIndices: [],
      activeLine: 19,
      formulaHighlight: "binary-not-found",
    });

    return {
      algorithm: "binary",
      found: false,
      foundIndex: -1,
      comparisons: 0,
      elementsExamined: 0,
      steps,
    };
  }

  let left = 0;
  let right = n - 1;
  let comparisons = 0;
  const eliminated = new Set<number>();
  const checked: number[] = [];

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const val = arr[mid];
    comparisons += 1;

    if (val === target) {
      steps.push({
        algorithm: "binary",
        stepNumber: steps.length + 1,
        left,
        right,
        mid,
        currentIndex: mid,
        currentValue: val,
        target,
        comparisonResult: "equal",
        isComparison: true,
        comparisonsCount: comparisons,
        action: `Found target ${target} at middle index ${mid}`,
        explanation: `Step ${steps.length + 1}: Search range is [${left}, ${right}]. Computed mid = floor((${left} + ${right}) / 2) = ${mid}. Comparing A[${mid}] = ${val} with target ${target}: they are equal! Target FOUND at index ${mid} in ${comparisons} comparison${comparisons === 1 ? "" : "s"}.`,
        status: "found",
        remainingRange: [left, right],
        checkedIndices: [...checked],
        eliminatedIndices: Array.from(eliminated).sort((a, b) => a - b),
        activeLine: 9,
        formulaHighlight: "binary-equal",
      });

      return {
        algorithm: "binary",
        found: true,
        foundIndex: mid,
        comparisons,
        elementsExamined: comparisons,
        steps,
      };
    }

    if (val < target) {
      const nextLeft = mid + 1;
      const nextRight = right;
      const discardedCount = mid - left + 1;

      steps.push({
        algorithm: "binary",
        stepNumber: steps.length + 1,
        left,
        right,
        mid,
        nextLeft,
        nextRight,
        currentIndex: mid,
        currentValue: val,
        target,
        comparisonResult: "less",
        isComparison: true,
        comparisonsCount: comparisons,
        action: `A[${mid}] (${val}) < ${target} → move left to ${nextLeft}`,
        explanation: `Step ${steps.length + 1}: Search range is [${left}, ${right}]. Computed mid = floor((${left} + ${right}) / 2) = ${mid}. Since A[${mid}] = ${val} is less than target ${target}, eliminate the left half [${left}..${mid}] (${discardedCount} element${discardedCount === 1 ? "" : "s"}) and set left = mid + 1 = ${nextLeft}.`,
        status: "searching",
        remainingRange: [left, right],
        nextRemainingRange: nextLeft <= nextRight ? [nextLeft, nextRight] : undefined,
        checkedIndices: [...checked],
        eliminatedIndices: Array.from(eliminated).sort((a, b) => a - b),
        activeLine: 13,
        formulaHighlight: "binary-less",
      });

      for (let idx = left; idx <= mid; idx++) {
        eliminated.add(idx);
      }
      checked.push(mid);
      left = nextLeft;
    } else {
      const nextLeft = left;
      const nextRight = mid - 1;
      const discardedCount = right - mid + 1;

      steps.push({
        algorithm: "binary",
        stepNumber: steps.length + 1,
        left,
        right,
        mid,
        nextLeft,
        nextRight,
        currentIndex: mid,
        currentValue: val,
        target,
        comparisonResult: "greater",
        isComparison: true,
        comparisonsCount: comparisons,
        action: `A[${mid}] (${val}) > ${target} → move right to ${nextRight}`,
        explanation: `Step ${steps.length + 1}: Search range is [${left}, ${right}]. Computed mid = floor((${left} + ${right}) / 2) = ${mid}. Since A[${mid}] = ${val} is greater than target ${target}, eliminate the right half [${mid}..${right}] (${discardedCount} element${discardedCount === 1 ? "" : "s"}) and set right = mid - 1 = ${nextRight}.`,
        status: "searching",
        remainingRange: [left, right],
        nextRemainingRange: nextLeft <= nextRight ? [nextLeft, nextRight] : undefined,
        checkedIndices: [...checked],
        eliminatedIndices: Array.from(eliminated).sort((a, b) => a - b),
        activeLine: 15,
        formulaHighlight: "binary-greater",
      });

      for (let idx = mid; idx <= right; idx++) {
        eliminated.add(idx);
      }
      checked.push(mid);
      right = nextRight;
    }
  }

  steps.push({
    algorithm: "binary",
    stepNumber: steps.length + 1,
    left,
    right,
    currentIndex: -1,
    currentValue: null,
    target,
    comparisonResult: "none",
    isComparison: false,
    comparisonsCount: comparisons,
    action: `Search space empty (left=${left} > right=${right}) — not found`,
    explanation: `Step ${steps.length + 1}: Now left (${left}) > right (${right}), which means the remaining search space is empty. Binary Search terminates after ${comparisons} comparison${comparisons === 1 ? "" : "s"} and returns -1 (NOT FOUND).`,
    status: "not-found",
    checkedIndices: [...checked],
    eliminatedIndices: Array.from(eliminated).sort((a, b) => a - b),
    activeLine: 19,
    formulaHighlight: "binary-not-found",
  });

  return {
    algorithm: "binary",
    found: false,
    foundIndex: -1,
    comparisons,
    elementsExamined: comparisons,
    steps,
  };
}
