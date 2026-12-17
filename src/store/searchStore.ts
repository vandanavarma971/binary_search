import { create } from "zustand";
import { binarySearchTrace } from "../algorithms/binarySearch";
import { linearSearchTrace } from "../algorithms/linearSearch";
import { SearchAlgorithm, SearchResult, SearchStep } from "../algorithms/searchTypes";
import {
  generateRandomArray,
  pickExistingOrNearbyTarget,
  PREDEFINED_EXAMPLES,
} from "../utils/arrayGenerator";
import { isArraySorted, parseArrayInput, parseTargetInput } from "../utils/validation";

export type LearningMode = "step" | "auto" | "compare";
export type ThemeMode = "dark" | "light";

interface SearchState {
  // Input & configuration
  algorithm: SearchAlgorithm;
  learningMode: LearningMode;
  theme: ThemeMode;
  reducedMotion: boolean;
  showExplanation: boolean;
  arrayValues: number[];
  arrayInputText: string;
  arrayInputError: string | null;
  target: number;
  targetInputText: string;
  targetInputError: string | null;
  randomSize: number;
  randomMin: number;
  randomMax: number;

  // Precomputed traces
  traceResult: SearchResult;
  linearCompareResult: SearchResult;
  binaryCompareResult: SearchResult;

  // Playback state (-1 means initial state before Step 1)
  currentStepIndex: number;
  compareStepIndex: number;
  isPlaying: boolean;
  speed: number; // 0.25 to 4.0

  // Actions
  setAlgorithm: (algorithm: SearchAlgorithm) => void;
  setLearningMode: (mode: LearningMode) => void;
  toggleTheme: () => void;
  setReducedMotion: (enabled: boolean) => void;
  toggleShowExplanation: () => void;

  setArrayInputText: (raw: string) => void;
  setTargetInputText: (raw: string) => void;
  applyPreset: (presetId: "small" | "medium" | "large") => void;
  generateNewRandomArray: () => void;
  sortCurrentArray: () => void;
  resetArrayToDefault: () => void;

  setRandomSize: (size: number) => void;
  setRandomMin: (min: number) => void;
  setRandomMax: (max: number) => void;
  setSpeed: (speed: number) => void;

  // Simulation controls
  nextStep: () => boolean;
  prevStep: () => void;
  resetSimulation: () => void;
  play: () => void;
  pause: () => void;
  togglePlayPause: () => void;
  goToStep: (index: number) => void;
}

const DEFAULT_PRESET = PREDEFINED_EXAMPLES[1]; // [5, 12, 18, 23, 31, 45, 52, 67, 78]

function computeTrace(algorithm: SearchAlgorithm, arr: number[], target: number): SearchResult {
  return algorithm === "linear"
    ? linearSearchTrace(arr, target)
    : binarySearchTrace(arr, target);
}

function computeTraces(algorithm: SearchAlgorithm, arr: number[], target: number) {
  return {
    traceResult: computeTrace(algorithm, arr, target),
    linearCompareResult: linearSearchTrace(arr, target),
    binaryCompareResult: binarySearchTrace(arr, target),
  };
}

const initialTraces = computeTraces("binary", DEFAULT_PRESET.values, DEFAULT_PRESET.defaultTarget);

export const useSearchStore = create<SearchState>((set, get) => ({
  algorithm: "binary",
  learningMode: "auto",
  theme: "dark",
  reducedMotion: false,
  showExplanation: true,
  arrayValues: [...DEFAULT_PRESET.values],
  arrayInputText: DEFAULT_PRESET.values.join(", "),
  arrayInputError: null,
  target: DEFAULT_PRESET.defaultTarget,
  targetInputText: String(DEFAULT_PRESET.defaultTarget),
  targetInputError: null,
  randomSize: 12,
  randomMin: 1,
  randomMax: 99,

  ...initialTraces,

  currentStepIndex: -1,
  compareStepIndex: -1,
  isPlaying: false,
  speed: 1,

  setAlgorithm: (algorithm) => {
    const { arrayValues, target } = get();
    set({
      algorithm,
      ...computeTraces(algorithm, arrayValues, target),
      currentStepIndex: -1,
      isPlaying: false,
    });
  },

  setLearningMode: (learningMode) => {
    set({
      learningMode,
      isPlaying: false,
    });
  },

  toggleTheme: () => {
    set((state) => ({
      theme: state.theme === "dark" ? "light" : "dark",
    }));
  },

  setReducedMotion: (reducedMotion) => set({ reducedMotion }),

  toggleShowExplanation: () =>
    set((state) => ({ showExplanation: !state.showExplanation })),

  setArrayInputText: (raw) => {
    const parsed = parseArrayInput(raw);
    if (!parsed.valid) {
      set({
        arrayInputText: raw,
        arrayInputError: parsed.error ?? "Invalid array input",
        isPlaying: false,
      });
      return;
    }

    const { algorithm, target } = get();
    set({
      arrayInputText: raw,
      arrayInputError: null,
      arrayValues: parsed.values,
      ...computeTraces(algorithm, parsed.values, target),
      currentStepIndex: -1,
      compareStepIndex: -1,
      isPlaying: false,
    });
  },

  setTargetInputText: (raw) => {
    const parsed = parseTargetInput(raw);
    if (!parsed.valid || parsed.value === null) {
      set({
        targetInputText: raw,
        targetInputError: parsed.error ?? "Invalid target",
        isPlaying: false,
      });
      return;
    }

    const { algorithm, arrayValues } = get();
    set({
      targetInputText: raw,
      targetInputError: null,
      target: parsed.value,
      ...computeTraces(algorithm, arrayValues, parsed.value),
      currentStepIndex: -1,
      compareStepIndex: -1,
      isPlaying: false,
    });
  },

  applyPreset: (presetId) => {
    const preset = PREDEFINED_EXAMPLES.find((p) => p.id === presetId) ?? DEFAULT_PRESET;
    const { algorithm } = get();
    set({
      arrayValues: [...preset.values],
      arrayInputText: preset.values.join(", "),
      arrayInputError: null,
      target: preset.defaultTarget,
      targetInputText: String(preset.defaultTarget),
      targetInputError: null,
      ...computeTraces(algorithm, preset.values, preset.defaultTarget),
      currentStepIndex: -1,
      compareStepIndex: -1,
      isPlaying: false,
    });
  },

  generateNewRandomArray: () => {
    const { randomSize, randomMin, randomMax, algorithm } = get();
    const generated = generateRandomArray({
      size: randomSize,
      min: randomMin,
      max: randomMax,
      sorted: algorithm === "binary",
    });
    const newTarget = pickExistingOrNearbyTarget(generated);

    set({
      arrayValues: generated,
      arrayInputText: generated.join(", "),
      arrayInputError: null,
      target: newTarget,
      targetInputText: String(newTarget),
      targetInputError: null,
      ...computeTraces(algorithm, generated, newTarget),
      currentStepIndex: -1,
      compareStepIndex: -1,
      isPlaying: false,
    });
  },

  sortCurrentArray: () => {
    const { arrayValues, algorithm, target } = get();
    if (isArraySorted(arrayValues)) return;
    const sorted = [...arrayValues].sort((a, b) => a - b);
    set({
      arrayValues: sorted,
      arrayInputText: sorted.join(", "),
      arrayInputError: null,
      ...computeTraces(algorithm, sorted, target),
      currentStepIndex: -1,
      compareStepIndex: -1,
      isPlaying: false,
    });
  },

  resetArrayToDefault: () => {
    const { algorithm } = get();
    set({
      arrayValues: [...DEFAULT_PRESET.values],
      arrayInputText: DEFAULT_PRESET.values.join(", "),
      arrayInputError: null,
      target: DEFAULT_PRESET.defaultTarget,
      targetInputText: String(DEFAULT_PRESET.defaultTarget),
      targetInputError: null,
      ...computeTraces(algorithm, DEFAULT_PRESET.values, DEFAULT_PRESET.defaultTarget),
      currentStepIndex: -1,
      compareStepIndex: -1,
      isPlaying: false,
    });
  },

  setRandomSize: (randomSize) =>
    set({ randomSize: Math.max(0, Math.min(100, Math.floor(randomSize))) }),

  setRandomMin: (randomMin) => set({ randomMin }),
  setRandomMax: (randomMax) => set({ randomMax }),

  setSpeed: (speed) => set({ speed: Math.max(0.25, Math.min(4, speed)) }),

  nextStep: () => {
    const {
      learningMode,
      currentStepIndex,
      compareStepIndex,
      traceResult,
      linearCompareResult,
      binaryCompareResult,
    } = get();

    if (learningMode === "compare") {
      const maxCompareIndex =
        Math.max(
          linearCompareResult.steps.length,
          binaryCompareResult.steps.length
        ) - 1;
      if (maxCompareIndex < 0) return false;
      if (compareStepIndex >= maxCompareIndex) {
        set({ isPlaying: false });
        return false;
      }
      const nextIdx = compareStepIndex + 1;
      set({ compareStepIndex: nextIdx });
      return nextIdx < maxCompareIndex;
    }

    const totalSteps = traceResult.steps.length;
    if (totalSteps === 0) {
      set({ isPlaying: false });
      return false;
    }
    if (currentStepIndex >= totalSteps - 1) {
      set({ isPlaying: false });
      return false;
    }
    const nextIdx = currentStepIndex + 1;
    set({ currentStepIndex: nextIdx });
    return nextIdx < totalSteps - 1;
  },

  prevStep: () => {
    const { learningMode, currentStepIndex, compareStepIndex } = get();
    if (learningMode === "compare") {
      set({
        compareStepIndex: Math.max(-1, compareStepIndex - 1),
        isPlaying: false,
      });
      return;
    }
    set({
      currentStepIndex: Math.max(-1, currentStepIndex - 1),
      isPlaying: false,
    });
  },

  resetSimulation: () => {
    const { learningMode } = get();
    if (learningMode === "compare") {
      set({ compareStepIndex: -1, isPlaying: false });
      return;
    }
    set({ currentStepIndex: -1, isPlaying: false });
  },

  play: () => {
    const {
      learningMode,
      currentStepIndex,
      compareStepIndex,
      traceResult,
      linearCompareResult,
      binaryCompareResult,
    } = get();

    if (learningMode === "compare") {
      const maxCompareIndex =
        Math.max(
          linearCompareResult.steps.length,
          binaryCompareResult.steps.length
        ) - 1;
      if (maxCompareIndex < 0) return;
      const startIndex =
        compareStepIndex === -1 || compareStepIndex >= maxCompareIndex
          ? 0
          : compareStepIndex;
      set({
        compareStepIndex: startIndex,
        isPlaying: startIndex < maxCompareIndex,
      });
      return;
    }

    const totalSteps = traceResult.steps.length;
    if (totalSteps === 0 || traceResult.error) return;

    const startIdx =
      currentStepIndex === -1 || currentStepIndex >= totalSteps - 1
        ? 0
        : currentStepIndex;
    set({
      currentStepIndex: startIdx,
      isPlaying: startIdx < totalSteps - 1,
    });
  },

  pause: () => set({ isPlaying: false }),

  togglePlayPause: () => {
    const { isPlaying, play, pause } = get();
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  },

  goToStep: (index) => {
    const { traceResult } = get();
    const clamped = Math.max(-1, Math.min(traceResult.steps.length - 1, index));
    set({ currentStepIndex: clamped, isPlaying: false });
  },
}));

export function getActiveStep(
  steps: SearchStep[],
  stepIndex: number
): SearchStep | null {
  if (stepIndex < 0 || stepIndex >= steps.length) return null;
  return steps[stepIndex];
}
