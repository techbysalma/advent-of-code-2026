const DIRECTIONS = [
  { dr: -1, dc: 0, bit: 1, opposite: 4 },
  { dr: 0, dc: 1, bit: 2, opposite: 8 },
  { dr: 1, dc: 0, bit: 4, opposite: 1 },
  { dr: 0, dc: -1, bit: 8, opposite: 2 }
];

const SHAPES = {
  "|": 5,
  "-": 10,
  F: 6,
  "7": 12,
  L: 3,
  J: 9
};

const PRINT_TIMES = {
  5: 2,
  10: 3,
  6: 5,
  12: 7,
  3: 11,
  9: 13
};

export function solvePartTwo(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const size = rows * cols;

  const domains = grid.flat().map(tile => {
    if (tile === "#") return [0];

    if (tile === ".") {
      return Object.values(SHAPES);
    }

    return [SHAPES[tile]];
  });

  const traceCount = grid.flat().filter(
    tile => tile !== "#"
  ).length;

  // Precompute neighbors for every tile
  const neighbors = Array.from({ length: size }, (_, i) => {
    const r = Math.floor(i / cols);
    const c = i % cols;

    return DIRECTIONS.map(direction => {
      const nr = r + direction.dr;
      const nc = c + direction.dc;

      const index =
        nr < 0 || nr >= rows ||
        nc < 0 || nc >= cols
          ? -1
          : nr * cols + nc;

      return { ...direction, index };
    });
  });

  // Remove incompatible shapes
  function propagate(domains) {
    let changed = true;

    while (changed) {
      changed = false;

      for (let i = 0; i < size; i++) {
        const current = domains[i];

        const valid = current.filter(shape => {
          return neighbors[i].every(
            ({ index, bit, opposite }) => {
              const connected = Boolean(shape & bit);

              if (index === -1) {
                return !connected;
              }

              return domains[index].some(neighbor => {
                return connected ===
                  Boolean(neighbor & opposite);
              });
            }
          );
        });

        if (valid.length === 0) return false;

        if (valid.length !== current.length) {
          domains[i] = valid;
          changed = true;
        }
      }

      if (!hasValidCycles(domains)) {
        return false;
      }
    }

    return true;
  }

  // Detect incomplete closed circuits using Union-Find
  function hasValidCycles(domains) {
    const parent = Array.from(
      { length: size },
      (_, i) => i
    );

    const componentSize = Array(size).fill(1);

    function find(i) {
      while (parent[i] !== i) {
        parent[i] = parent[parent[i]];
        i = parent[i];
      }

      return i;
    }

    for (let i = 0; i < size; i++) {
      for (const { index, bit, opposite } of neighbors[i]) {
        if (index === -1 || index <= i) continue;

        // Check whether the connection is mandatory
        const forced =
          domains[i].every(shape => shape & bit) &&
          domains[index].every(shape => shape & opposite);

        if (!forced) continue;

        const rootA = find(i);
        const rootB = find(index);

        if (rootA === rootB) {
          // A closed loop must contain every trace
          if (componentSize[rootA] !== traceCount) {
            return false;
          }

          continue;
        }

        parent[rootB] = rootA;
        componentSize[rootA] += componentSize[rootB];
      }
    }

    return true;
  }

  // Ensure that all traces can still be connected
  function canConnectAll(domains) {
    const start = domains.findIndex(
      shapes => shapes[0] !== 0
    );

    if (start === -1) return false;

    const visited = new Set([start]);
    const queue = [start];

    for (let i = 0; i < queue.length; i++) {
      const current = queue[i];

      for (const { index, bit, opposite } of neighbors[current]) {
        if (index === -1 || visited.has(index)) {
          continue;
        }

        const possible =
          domains[current].some(shape => shape & bit) &&
          domains[index].some(shape => shape & opposite);

        if (possible) {
          visited.add(index);
          queue.push(index);
        }
      }
    }

    return visited.size === traceCount;
  }

  // Explore remaining possibilities
  function search(domains) {
    if (!propagate(domains)) return null;

    if (!canConnectAll(domains)) return null;

    let selected = -1;
    let minOptions = Infinity;

    // Select the tile with the fewest possibilities
    for (let i = 0; i < size; i++) {
      const count = domains[i].length;

      if (count > 1 && count < minOptions) {
        selected = i;
        minOptions = count;
      }
    }

    // Every tile has been resolved
    if (selected === -1) {
      return domains;
    }

    // Try each possible shape
    for (const shape of domains[selected]) {
      const next = domains.map(options => [...options]);

      next[selected] = [shape];

      const result = search(next);

      if (result !== null) {
        return result;
      }
    }

    return null;
  }

  const solution = search(domains);

  if (!solution) {
    throw new Error("No valid circuit found");
  }

  // Calculate the total printing time
  let total = 0;

  for (let i = 0; i < size; i++) {
    const shape = solution[i][0];

    if (shape === 0) continue;

    const r = Math.floor(i / cols);
    const c = i % cols;

    const positionFactor = 1 + r + 1000 * c;

    total += PRINT_TIMES[shape] * positionFactor;
  }

  return total;
}
