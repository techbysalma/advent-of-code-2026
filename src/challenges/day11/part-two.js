// Merge overlapping and consecutive intervals
function mergeIntervals(intervals) {
  if (intervals.length === 0) return [];

  intervals.sort(([a], [b]) =>
    a < b ? -1 : a > b ? 1 : 0
  );

  const merged = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const [start, end] = intervals[i];
    const last = merged[merged.length - 1];

    if (start <= last[1] + 1n) {
      if (end > last[1]) {
        last[1] = end;
      }
    } else {
      merged.push([start, end]);
    }
  }

  return merged;
}

// Restrict an interval using a condition
function restrictInterval(interval, condition, executed) {
  let [start, end] = interval;

  if (!condition) {
    return executed ? [start, end] : null;
  }

  const { operator, value } = condition;

  if (operator === "<") {
    if (executed) {
      const limit = value - 1n;
      end = end < limit ? end : limit;
    } else {
      start = start > value ? start : value;
    }
  } else if (operator === ">") {
    if (executed) {
      const limit = value + 1n;
      start = start > limit ? start : limit;
    } else {
      end = end < value ? end : value;
    }
  }

  return start <= end ? [start, end] : null;
}

// Reverse an arithmetic operation on an interval
function reverseOperation(interval, instruction) {
  const [start, end] = interval;
  const { operation, value } = instruction;

  switch (operation) {
    case "ADD":
      return [
        start - value,
        end - value,
      ];

    case "SUBTRACT":
      return [
        value - end,
        value - start,
      ];

    default:
      throw new Error("Invalid operation");
  }
}

// Reverse an instruction
function reverseInstruction(interval, instruction) {
  const results = [];

  // Case 1: the instruction was executed
  const reversed = reverseOperation(
    interval,
    instruction
  );

  const executed = restrictInterval(
    reversed,
    instruction.condition,
    true
  );

  if (executed) {
    results.push(executed);
  }

  // Case 2: the instruction was skipped
  if (instruction.condition) {
    const skipped = restrictInterval(
      interval,
      instruction.condition,
      false
    );

    if (skipped) {
      results.push(skipped);
    }
  }

  return results;
}

export function solvePartTwo(instructions) {
  let intervals = [[2026n, 2026n]];

  for (let i = instructions.length - 1; i >= 0; i--) {
    const nextIntervals = [];

    for (const interval of intervals) {
      const candidates = reverseInstruction(
        interval,
        instructions[i]
      );

      for (const candidate of candidates) {
        nextIntervals.push(candidate);
      }
    }

    intervals = mergeIntervals(nextIntervals);
  }

  // Count every integer contained in the intervals
  const total = intervals.reduce(
    (sum, [start, end]) =>
      sum + (end - start + 1n),
    0n
  );

  return total.toString();
}
