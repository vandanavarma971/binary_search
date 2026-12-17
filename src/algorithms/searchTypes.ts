export type SearchAlgorithm = "linear" | "binary";

export type ComparisonResult = "equal" | "less" | "greater" | "none";

export type SearchStatus = "searching" | "found" | "not-found";

export type FormulaHighlight =
  | "linear-compare"
  | "linear-found"
  | "linear-not-found"
  | "binary-mid"
  | "binary-equal"
  | "binary-less"
  | "binary-greater"
  | "binary-not-found";

export interface SearchStep {
  algorithm: SearchAlgorithm;
  stepNumber: number;
  left?: number;
  right?: number;
  mid?: number;
  nextLeft?: number;
  nextRight?: number;
  currentIndex: number;
  currentValue: number | null;
  target: number;
  comparisonResult: ComparisonResult;
  isComparison: boolean;
  comparisonsCount: number;
  action: string;
  explanation: string;
  status: SearchStatus;
  remainingRange?: [number, number];
  nextRemainingRange?: [number, number];
  checkedIndices: number[];
  eliminatedIndices: number[];
  activeLine: number;
  formulaHighlight: FormulaHighlight;
}

export interface SearchResult {
  algorithm: SearchAlgorithm;
  found: boolean;
  foundIndex: number;
  comparisons: number;
  elementsExamined: number;
  steps: SearchStep[];
  error?: string;
}

export interface ComplexityInfo {
  algorithm: SearchAlgorithm;
  name: string;
  bestCase: string;
  averageCase: string;
  worstCase: string;
  spaceComplexity: string;
  requiresSorted: boolean;
  summary: string;
}
