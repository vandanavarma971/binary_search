import { describe, expect, it } from "vitest";
import { linearSearchTrace } from "../algorithms/linearSearch";

describe("linearSearchTrace", () => {
  it("inspects every element sequentially from left to right until found", () => {
    const arr = [10, 20, 30, 40, 50];
    const result = linearSearchTrace(arr, 40);

    expect(result.found).toBe(true);
    expect(result.foundIndex).toBe(3);
    expect(result.comparisons).toBe(4);
    expect(result.elementsExamined).toBe(4);
    expect(result.steps).toHaveLength(4);

    // Every step must inspect index 0, 1, 2, 3 in exact order
    expect(result.steps.map((s) => s.currentIndex)).toEqual([0, 1, 2, 3]);
    expect(result.steps.map((s) => s.currentValue)).toEqual([10, 20, 30, 40]);
    expect(result.steps.map((s) => s.comparisonsCount)).toEqual([1, 2, 3, 4]);

    expect(result.steps[0].comparisonResult).toBe("less");
    expect(result.steps[0].status).toBe("searching");
    expect(result.steps[0].checkedIndices).toEqual([]);

    expect(result.steps[2].checkedIndices).toEqual([0, 1]);
    expect(result.steps[3].comparisonResult).toBe("equal");
    expect(result.steps[3].status).toBe("found");
    expect(result.steps[3].activeLine).toBe(4);
  });

  it("handles target at index 0 in O(1) best case (1 comparison)", () => {
    const result = linearSearchTrace([42, 15, 8, 99], 42);

    expect(result.found).toBe(true);
    expect(result.foundIndex).toBe(0);
    expect(result.comparisons).toBe(1);
    expect(result.steps).toHaveLength(1);
    expect(result.steps[0].status).toBe("found");
  });

  it("works on unsorted arrays", () => {
    const arr = [99, -5, 42, 7, 13, 0];
    const result = linearSearchTrace(arr, 13);

    expect(result.found).toBe(true);
    expect(result.foundIndex).toBe(4);
    expect(result.comparisons).toBe(5);
    expect(result.steps.map((s) => s.currentIndex)).toEqual([0, 1, 2, 3, 4]);
  });

  it("checks all elements and terminates with not-found without inflating comparison count", () => {
    const arr = [10, 20, 30];
    const result = linearSearchTrace(arr, 99);

    expect(result.found).toBe(false);
    expect(result.foundIndex).toBe(-1);
    expect(result.comparisons).toBe(3);
    expect(result.elementsExamined).toBe(3);
    expect(result.steps).toHaveLength(4); // 3 comparison steps + 1 termination step

    expect(result.steps.slice(0, 3).map((s) => s.currentIndex)).toEqual([0, 1, 2]);
    const finalStep = result.steps[3];
    expect(finalStep.status).toBe("not-found");
    expect(finalStep.isComparison).toBe(false);
    expect(finalStep.comparisonsCount).toBe(3);
    expect(finalStep.checkedIndices).toEqual([0, 1, 2]);
    expect(finalStep.activeLine).toBe(7);
  });
});
