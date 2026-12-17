export interface ArrayPreset {
  id: "small" | "medium" | "large";
  label: string;
  description: string;
  values: number[];
  defaultTarget: number;
}

export const PREDEFINED_EXAMPLES: ArrayPreset[] = [
  {
    id: "small",
    label: "Small (5)",
    description: "[10, 20, 30, 40, 50]",
    values: [10, 20, 30, 40, 50],
    defaultTarget: 40,
  },
  {
    id: "medium",
    label: "Medium (9)",
    description: "[5, 12, 18, 23, 31, 45, 52, 67, 78]",
    values: [5, 12, 18, 23, 31, 45, 52, 67, 78],
    defaultTarget: 52,
  },
  {
    id: "large",
    label: "Large (24)",
    description: "24 sorted elements",
    values: [
      -18, -9, -3, 2, 7, 11, 16, 21, 25, 30, 34, 39, 44, 48, 53, 58, 62, 67, 73,
      79, 84, 90, 95, 102,
    ],
    defaultTarget: 73,
  },
];

export interface RandomArrayOptions {
  size: number;
  min: number;
  max: number;
  sorted: boolean;
}

export function generateRandomArray({
  size,
  min,
  max,
  sorted,
}: RandomArrayOptions): number[] {
  const safeSize = Math.max(0, Math.min(100, Math.floor(size)));
  const low = Math.min(min, max);
  const high = Math.max(min, max);
  const span = high - low + 1;

  const result: number[] = [];
  for (let i = 0; i < safeSize; i++) {
    const val = low + Math.floor(Math.random() * span);
    result.push(val);
  }

  if (sorted) {
    result.sort((a, b) => a - b);
  }
  return result;
}

export function pickExistingOrNearbyTarget(arr: number[]): number {
  if (arr.length === 0) return 10;
  const idx = Math.floor(arr.length * 0.7);
  return arr[Math.min(idx, arr.length - 1)];
}
