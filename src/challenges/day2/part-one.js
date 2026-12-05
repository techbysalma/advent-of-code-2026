export function solvePartOne(instructions) {
  const colors = 'roygbv';

  let currentPosition = 0;
  let totalDistance = 0;

  for (const instruction of instructions) {
    const nextPosition = colors.indexOf(instruction);

    let distance = nextPosition - currentPosition;

    if (distance <= 0) {
      distance += colors.length;
    }

    totalDistance += distance;
    currentPosition = nextPosition;
  }

  return totalDistance;
}
