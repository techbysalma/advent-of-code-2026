import { applyButton } from './part-one.js';

export function solvePartTwo(buttons) {
  const MAX_VALUE = 9999n;

  const visited = new Set([0n]);
  const queue = [0n];

  // Explore every reachable state
  for (let i = 0; i < queue.length; i++) {
    const currentValue = queue[i];

    for (const button of buttons) {
      const nextValue = applyButton(currentValue, button);

      // Ignore values exceeding four digits
      if (nextValue > MAX_VALUE) {
        continue;
      }

      // Explore only new values
      if (!visited.has(nextValue)) {
        visited.add(nextValue);
        queue.push(nextValue);
      }
    }
  }

  // Sum every distinct reachable value
  return [...visited].reduce(
    (total, value) => total + value,
    0n
  );
}
