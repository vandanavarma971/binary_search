import { describe, expect, it } from "vitest";
import { binarySearchTrace } from "../algorithms/binarySearch";

describe("binarySearchTrace", () => {
  it("computes mid correctly, shrinks left/right pointers, and finds target", () => {
    const arr = [5, 12, 18, 23, 31, 45, 52, 67, 78];
    const result = binarySearchTrace(arr, 52);

    expect(result.error).toBeUndefined();
    expect(result.found).toBe(true);
    expect(result.foundIndex).toBe(6);
    expect(result.comparisons).toBe(2);

    // Step 1: left=0, right=8, mid=4 (val=31 < 52) -> nextLeft=5
    expect(result.steps[0]).toMatchObject({
      left: 0,
      right: 8,
      mid: 4,
      nextLeft: 5,
      nextRight: 8,
      currentValue: 31,
      comparisonResult: "less",
      status: "searching",
      comparisonsCount: 1,
      remainingRange: [0, 8],
      nextRemainingRange: [5, 8],
    });

    // Step 2: left=5, right=8, mid=6 (val=52 === 52)? Wait: floor((5+8)/2) = 6 -> val=52!
    // Wait: let's check step count! floor((0+8)/2)=4 -> 31<52 -> left=5, right=8 -> floor((5+8)/2)=6 -> 52===52!
    // That's 2 comparisons! Let's check:
    expect(result.comparisons).toBe(2);
    expect(result.steps[1]).toMatchObject({
      left: 5,
      right: 8,
      mid: 6,
      currentValue: 52,
      comparisonResult: "equal",
      status: "found",
      comparisonsCount: 2,
      eliminatedIndices: [0, 1, 2, 3, 4],
    });
  });

  it("handles both left and right pointer shifts when searching for 23", () => {
    const arr = [5, 12, 18, 23, 31, 45, 52, 67, 78];
    const result = binarySearchTrace(arr, 23);

    expect(result.found).toBe(true);
    expect(result.foundIndex).toBe(3);
    // Step 1: l=0, r=8, mid=4 (31 > 23) -> r=3
    // Step 2: l=0, r=3, mid=1 (12 < 23) -> l=2
    // Step 3: l=2, r=3, mid=2 (18 < 23) -> l=3
    // Step 4: l=3, r=3, mid=3 (23 === 23) -> found!
    expect(result.comparisons).toBe(4);
    expect(result.steps.map((s) => s.mid)).toEqual([4, 1, 2, 3]);
    expect(result.steps[0].nextRight).toBe(3);
    expect(result.steps[1].nextLeft).toBe(2);
    expect(result.steps[2].nextLeft).toBe(3);
    expect(result.steps[3].status).toBe("found");
    expect(result.steps[3].eliminatedIndices).toEqual([0, 1, 2, 4, 5, 6, 7, 8]);
  });

  it("terminates cleanly with left > right when target is absent", () => {
    const arr = [10, 20, 30, 40, 50];
    const result = binarySearchTrace(arr, 45);

    expect(result.found).toBe(false);
    expect(result.foundIndex).toBe(-1);
    expect(result.comparisons).toBe(3);
    const lastStep = result.steps[result.steps.length - 1];
    expect(lastStep.status).toBe("not-found");
    expect(lastStep.isComparison).toBe(false);
    expect(lastStep.left).toBe(4);
    expect(lastStep.right).toBe(3);
    expect(lastStep.comparisonsCount).toBe(3);
    expect(lastStep.eliminatedIndices).toEqual([0, 1, 2, 3, 4]);
    expect(lastStep.activeLine).toBe(19);
  });

  it("rejects unsorted arrays with a clear error and zero steps", () => {
    const result = binarySearchTrace([10, 50, 20, 40], 20);

    expect(result.error).toBeDefined();
    expect(result.steps).toHaveLength(0);
    expect(result.found).toBe(false);
    expect(result.comparisons).toBe(0);
  });
});
