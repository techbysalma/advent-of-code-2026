export function solvePartTwo(instructions) {
  const colors = 'roygbv';
  const frequencies = new Map();

  // Count remaining instructions
  for (const color of instructions) {
    frequencies.set(
      color,
      (frequencies.get(color) ?? 0) + 1
    );
  }

  let currentPosition = 0;
  let totalDistance = 0;

  for (const instruction of instructions) {

    // Search from the longest to the shortest distance
    for (let distance = 6; distance >= 1; distance--) {

      const nextPosition =
        (currentPosition + distance) % colors.length;

      const nextColor = colors[nextPosition];

      const remaining = frequencies.get(nextColor) ?? 0;

      if (remaining > 0) {
        totalDistance += distance;

        frequencies.set(nextColor, remaining - 1);

        currentPosition = nextPosition;

        break;
      }
    }
  }

  return totalDistance;
}
