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
  "|": 2,
  "-": 3,
  F: 5,
  "7": 7,
  L: 11,
  J: 13
};

export function solvePartOne(grid) {
  const rows = grid.length;
  const cols = grid[0].length;

  // Initialize possible shapes for each tile
  const domains = grid.map(row =>
    row.map(tile => {
      if (tile === "#") return [0];

      if (tile === ".") {
        return Object.values(SHAPES);
      }

      return [SHAPES[tile]];
    })
  );

  let changed = true;

  // Constraint propagation
  while (changed) {
    changed = false;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const current = domains[r][c];

        const valid = current.filter(shape => {
          return DIRECTIONS.every(
            ({ dr, dc, bit, opposite }) => {
              const nr = r + dr;
              const nc = c + dc;

              const connected = Boolean(shape & bit);

              // Check grid boundaries
              if (
                nr < 0 ||
                nr >= rows ||
                nc < 0 ||
                nc >= cols
              ) {
                return !connected;
              }

              // Check compatible neighboring shapes
              return domains[nr][nc].some(neighbor => {
                return connected ===
                  Boolean(neighbor & opposite);
              });
            }
          );
        });

        if (valid.length === 0) {
          throw new Error(
            `No valid shape at ${r},${c}`
          );
        }

        if (valid.length !== current.length) {
          domains[r][c] = valid;
          changed = true;
        }
      }
    }
  }

  // Calculate the total printing time
  let total = 0;

  const shapeNames = Object.fromEntries(
    Object.entries(SHAPES).map(
      ([name, mask]) => [mask, name]
    )
  );

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const possible = domains[r][c];

      // Ignore unresolved tiles and obstructions
      if (possible.length !== 1 || possible[0] === 0) {
        continue;
      }

      const shape = shapeNames[possible[0]];

      const positionFactor = 1 + r + 1000 * c;

      total += PRINT_TIMES[shape] * positionFactor;
    }
  }

  return total;
}
