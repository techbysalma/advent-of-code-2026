export function solvePartOne(locations, target = "SHOVEL") {
  const cache = new Map();
  const visiting = new Set();

  function resolve(name) {
    // Return an already calculated location
    if (cache.has(name)) {
      return cache.get(name);
    }

    if (visiting.has(name)) {
      throw new Error(`Circular dependency: ${name}`);
    }

    const location = locations.get(name);

    if (!location) {
      throw new Error(`Unknown location: ${name}`);
    }

    visiting.add(name);

    let result;

    switch (location.type) {
      case "absolute":
        result = {
          x: location.x,
          y: location.y
        };
        break;

      case "relative": {
        const reference = resolve(location.reference);

        result = {
          x: reference.x + location.dx,
          y: reference.y + location.dy
        };
        break;
      }

      case "between": {
        const first = resolve(location.first);
        const second = resolve(location.second);

        result = {
          x: (first.x + second.x) / 2,
          y: (first.y + second.y) / 2
        };
        break;
      }

      default:
        throw new Error(`Unknown instruction type`);
    }

    visiting.delete(name);

    // Save the calculated coordinates
    cache.set(name, result);

    return result;
  }

  const { x, y } = resolve(target);

  return `${x},${y}`;
}
