export function applyButton(value, button) {

  // Convert to octal representation
  if (button === 'oct') {
    return BigInt(value.toString(8));
  }

  // Remove the last digit
  if (button === 'bksp') {
    return value / 10n;
  }

  // Replace digits
  if (button.includes('->')) {
    const [from, to] = button.split('->');

    return BigInt(
      value.toString().replaceAll(from, to)
    );
  }

  // Multiplication
  if (button.startsWith('*')) {
    return value * BigInt(button.slice(1));
  }

  // Division
  if (button.startsWith('/')) {
    return value / BigInt(button.slice(1));
  }

  // Append digits
  return BigInt(value.toString() + button);
}

export function solvePartOne(buttons) {
  const visited = new Set([0n]);

  let currentLevel = new Set([0n]);

  // Explore up to three button presses
  for (let step = 0; step < 3; step++) {
    const nextLevel = new Set();

    for (const value of currentLevel) {
      for (const button of buttons) {

        const nextValue = applyButton(value, button);

        if (!visited.has(nextValue)) {
          visited.add(nextValue);
          nextLevel.add(nextValue);
        }
      }
    }

    currentLevel = nextLevel;
  }

  return [...visited].reduce(
    (total, value) => total + value,
    0n
  );
}
