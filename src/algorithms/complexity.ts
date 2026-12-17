import { ComplexityInfo, SearchAlgorithm } from "./searchTypes";

export const ALGORITHM_COMPLEXITY: Record<SearchAlgorithm, ComplexityInfo> = {
  linear: {
    algorithm: "linear",
    name: "Linear Search",
    bestCase: "O(1)",
    averageCase: "O(n)",
    worstCase: "O(n)",
    spaceComplexity: "O(1)",
    requiresSorted: false,
    summary:
      "Checks every element sequentially from index 0. Works on any array (sorted or unsorted), but worst-case comparisons grow linearly with array size n.",
  },
  binary: {
    algorithm: "binary",
    name: "Binary Search",
    bestCase: "O(1)",
    averageCase: "O(log n)",
    worstCase: "O(log n)",
    spaceComplexity: "O(1)",
    requiresSorted: true,
    summary:
      "Repeatedly halves the search interval by inspecting the middle element. Requires a sorted array and guarantees logarithmic worst-case comparisons.",
  },
};

export interface ComplexityCurvePoint {
  n: number;
  linearBest: number;
  linearAverage: number;
  linearWorst: number;
  binaryBest: number;
  binaryAverage: number;
  binaryWorst: number;
}

/**
 * Generates theoretical comparison counts (not fabricated wall-clock timings)
 * across input sizes to illustrate O(n) vs O(log2 n) scaling.
 */
export function buildComplexityCurve(
  sizes: number[] = [1, 4, 8, 16, 32, 64, 128, 256, 512, 1024]
): ComplexityCurvePoint[] {
  return sizes.map((n) => {
    const safeN = Math.max(1, n);
    const binaryWorst = Math.floor(Math.log2(safeN)) + 1;
    const binaryAverage = Math.max(1, Number(Math.log2(safeN).toFixed(1)));
    const linearAverage = Number(((safeN + 1) / 2).toFixed(1));

    return {
      n: safeN,
      linearBest: 1,
      linearAverage,
      linearWorst: safeN,
      binaryBest: 1,
      binaryAverage,
      binaryWorst,
    };
  });
}

export function theoreticalWorstCase(algorithm: SearchAlgorithm, n: number): number {
  if (n <= 0) return 0;
  return algorithm === "linear" ? n : Math.floor(Math.log2(n)) + 1;
}

export function theoreticalAverageCase(algorithm: SearchAlgorithm, n: number): number {
  if (n <= 0) return 0;
  if (algorithm === "linear") {
    return Number(((n + 1) / 2).toFixed(1));
  }
  return Math.max(1, Number(Math.log2(n).toFixed(1)));
}
