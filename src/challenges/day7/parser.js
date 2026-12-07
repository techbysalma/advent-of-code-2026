export function parseInput(input) {
  const locations = new Map();

  for (const line of input.trim().split(/\r?\n/)) {
    if (!line.trim()) continue;

    let match;

    // Absolute coordinates
    if (
      (match = line.match(
        /^([A-Z]+) is at ([+-]?\d+),([+-]?\d+)$/
      ))
    ) {
      const [, name, x, y] = match;

      locations.set(name, {
        type: "absolute",
        x: Number(x),
        y: Number(y)
      });
    }

    // Relative coordinates
    else if (
      (match = line.match(
        /^([A-Z]+) is ([+-]?\d+),([+-]?\d+) from ([A-Z]+)$/
      ))
    ) {
      const [, name, dx, dy, reference] = match;

      locations.set(name, {
        type: "relative",
        dx: Number(dx),
        dy: Number(dy),
        reference
      });
    }

    // Coordinates between two locations
    else if (
      (match = line.match(
        /^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$/
      ))
    ) {
      const [, name, first, second] = match;

      locations.set(name, {
        type: "between",
        first,
        second
      });
    } else {
      throw new Error(`Invalid instruction: ${line}`);
    }
  }

  return locations;
}
