export interface ArrayParseResult {
  valid: boolean;
  values: number[];
  error?: string;
}

export const MAX_ARRAY_SIZE = 100;

/**
 * Checks whether an array is sorted in non-decreasing (ascending) order.
 * Empty and 1-element arrays are considered sorted.
 */
export function isArraySorted(arr: number[]): boolean {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) {
      return false;
    }
  }
  return true;
}

/**
 * Parses comma- or whitespace-separated integers into a numeric array.
 * Supports empty input (returns empty array), negative numbers, and duplicates.
 */
export function parseArrayInput(raw: string): ArrayParseResult {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { valid: true, values: [] };
  }

  const tokens = trimmed.split(/[\s,]+/).filter(Boolean);
  if (tokens.length > MAX_ARRAY_SIZE) {
    return {
      valid: false,
      values: [],
      error: `Maximum supported array size is ${MAX_ARRAY_SIZE} elements (entered ${tokens.length}).`,
    };
  }

  const values: number[] = [];
  for (const token of tokens) {
    if (!/^-?\d+$/.test(token)) {
      return {
        valid: false,
        values: [],
        error: `"${token}" is not a valid integer. Enter integers separated by commas or spaces.`,
      };
    }
    const parsed = Number(token);
    if (!Number.isSafeInteger(parsed)) {
      return {
        valid: false,
        values: [],
        error: `"${token}" is outside the safe integer range.`,
      };
    }
    values.push(parsed);
  }

  return { valid: true, values };
}

export function parseTargetInput(raw: string): {
  valid: boolean;
  value: number | null;
  error?: string;
} {
  const trimmed = raw.trim();
  if (trimmed === "" || trimmed === "-") {
    return { valid: false, value: null, error: "Enter a target integer." };
  }
  if (!/^-?\d+$/.test(trimmed)) {
    return {
      valid: false,
      value: null,
      error: `"${trimmed}" is not a valid integer.`,
    };
  }
  const parsed = Number(trimmed);
  if (!Number.isSafeInteger(parsed)) {
    return {
      valid: false,
      value: null,
      error: "Target value is outside the safe integer range.",
    };
  }
  return { valid: true, value: parsed };
}
