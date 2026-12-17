import { describe, expect, it } from "vitest";
import { binarySearchTrace } from "../algorithms/binarySearch";
import { theoreticalWorstCase } from "../algorithms/complexity";
import { linearSearchTrace } from "../algorithms/linearSearch";
import { isArraySorted, parseArrayInput } from "../utils/validation";
import { useSearchStore } from "../store/searchStore";

describe("edgeCases", () => {
  it("handles empty arrays in both Linear Search and Binary Search", () => {
    const lin = linearSearchTrace([], 10);
    expect(lin.found).toBe(false);
    expect(lin.foundIndex).toBe(-1);
    expect(lin.comparisons).toBe(0);
    expect(lin.steps).toHaveLength(1);
    expect(lin.steps[0].status).toBe("not-found");

    const bin = binarySearchTrace([], 10);
    expect(bin.error).toBeUndefined();
    expect(bin.found).toBe(false);
    expect(bin.foundIndex).toBe(-1);
    expect(bin.comparisons).toBe(0);
    expect(bin.steps).toHaveLength(1);
    expect(bin.steps[0].status).toBe("not-found");
  });

  it("handles single-element arrays (both match and miss)", () => {
    expect(linearSearchTrace([7], 7).foundIndex).toBe(0);
    expect(linearSearchTrace([7], 7).comparisons).toBe(1);
    expect(linearSearchTrace([7], 8).found).toBe(false);
    expect(linearSearchTrace([7], 8).comparisons).toBe(1);

    expect(binarySearchTrace([7], 7).foundIndex).toBe(0);
    expect(binarySearchTrace([7], 7).comparisons).toBe(1);
    expect(binarySearchTrace([7], 8).found).toBe(false);
    expect(binarySearchTrace([7], 8).comparisons).toBe(1);
  });

  it("handles duplicate values properly", () => {
    const arr = [2, 5, 5, 5, 9, 12];
    const lin = linearSearchTrace(arr, 5);
    // Linear Search always finds the first occurrence
    expect(lin.found).toBe(true);
    expect(lin.foundIndex).toBe(1);

    const bin = binarySearchTrace(arr, 5);
    expect(bin.found).toBe(true);
    expect(arr[bin.foundIndex]).toBe(5);
  });

  it("handles negative and positive integers", () => {
    const arr = [-100, -45, -12, 0, 14, 88];
    const lin = linearSearchTrace(arr, -45);
    expect(lin.found).toBe(true);
    expect(lin.foundIndex).toBe(1);

    const bin = binarySearchTrace(arr, -45);
    expect(bin.found).toBe(true);
    expect(bin.foundIndex).toBe(1);
  });

  it("handles targets below minimum and above maximum", () => {
    const arr = [10, 20, 30, 40, 50];
    expect(binarySearchTrace(arr, -99).found).toBe(false);
    expect(binarySearchTrace(arr, 999).found).toBe(false);
    expect(linearSearchTrace(arr, -99).found).toBe(false);
    expect(linearSearchTrace(arr, 999).found).toBe(false);
  });

  it("respects theoretical O(log n) worst-case bound for 100-element arrays", () => {
    const arr = Array.from({ length: 100 }, (_, i) => i * 2);
    const binMiss = binarySearchTrace(arr, 999);
    const maxAllowed = theoreticalWorstCase("binary", 100);
    expect(binMiss.found).toBe(false);
    expect(binMiss.comparisons).toBeLessThanOrEqual(maxAllowed);
  });

  it("validates array parsing and sorting checks", () => {
    expect(parseArrayInput("").values).toEqual([]);
    expect(parseArrayInput("10, -5, 20 30").values).toEqual([10, -5, 20, 30]);
    expect(parseArrayInput("10, abc, 20").valid).toBe(false);
    expect(isArraySorted([1, 2, 2, 5])).toBe(true);
    expect(isArraySorted([1, 3, 2])).toBe(false);
  });

  it("keeps Zustand simulation trace synchronized without skipping steps or mutating unsorted input", () => {
    const store = useSearchStore.getState();
    store.setAlgorithm("binary");
    store.setArrayInputText("40, 10, 30, 20");
    store.setTargetInputText("30");

    // Unsorted array must not be silently sorted and must block binary search
    let state = useSearchStore.getState();
    expect(state.arrayValues).toEqual([40, 10, 30, 20]);
    expect(state.traceResult.error).toBeDefined();
    expect(state.currentStepIndex).toBe(-1);

    // Explicit user sort enables binary search
    store.sortCurrentArray();
    state = useSearchStore.getState();
    expect(state.arrayValues).toEqual([10, 20, 30, 40]);
    expect(state.traceResult.error).toBeUndefined();

    // Linear search steps sequentially from index 0 with exact counters
    store.setAlgorithm("linear");
    state = useSearchStore.getState();
    expect(state.currentStepIndex).toBe(-1);

    store.nextStep();
    expect(useSearchStore.getState().currentStepIndex).toBe(0);
    expect(useSearchStore.getState().traceResult.steps[0].currentIndex).toBe(0);

    store.nextStep();
    expect(useSearchStore.getState().currentStepIndex).toBe(1);
    expect(useSearchStore.getState().traceResult.steps[1].currentIndex).toBe(1);

    store.prevStep();
    expect(useSearchStore.getState().currentStepIndex).toBe(0);

    store.resetSimulation();
    expect(useSearchStore.getState().currentStepIndex).toBe(-1);
    expect(useSearchStore.getState().isPlaying).toBe(false);
  });
});
