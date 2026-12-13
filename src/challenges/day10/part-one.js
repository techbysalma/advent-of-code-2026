const DIRECTIONS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1]
];

// Calculate shortest distances from a robot
function bfs(grid, start) {
  const rows = grid.length;
  const cols = grid[0].length;

  const distances = Array.from(
    { length: rows },
    () => Array(cols).fill(Infinity)
  );

  const queue = [start];

  distances[start[0]][start[1]] = 0;

  for (let i = 0; i < queue.length; i++) {
    const [r, c] = queue[i];

    for (const [dr, dc] of DIRECTIONS) {
      const nr = r + dr;
      const nc = c + dc;

      if (
        nr < 0 ||
        nr >= rows ||
        nc < 0 ||
        nc >= cols ||
        grid[nr][nc] === "#" ||
        distances[nr][nc] !== Infinity
      ) {
        continue;
      }

      distances[nr][nc] = distances[r][c] + 1;

      queue.push([nr, nc]);
    }
  }

  return distances;
}

// Find the minimum-cost assignment
function hungarian(costs) {
  const n = costs.length;
  const m = costs[0].length;

  if (n > m) {
    throw new Error("Not enough shelters");
  }

  const u = Array(n + 1).fill(0);
  const v = Array(m + 1).fill(0);
  const p = Array(m + 1).fill(0);
  const way = Array(m + 1).fill(0);

  for (let i = 1; i <= n; i++) {
    p[0] = i;

    let j0 = 0;

    const minv = Array(m + 1).fill(Infinity);
    const used = Array(m + 1).fill(false);

    do {
      used[j0] = true;

      const i0 = p[j0];

      let delta = Infinity;
      let j1 = 0;

      for (let j = 1; j <= m; j++) {
        if (used[j]) continue;

        const current =
          costs[i0 - 1][j - 1] - u[i0] - v[j];

        if (current < minv[j]) {
          minv[j] = current;
          way[j] = j0;
        }

        if (minv[j] < delta) {
          delta = minv[j];
          j1 = j;
        }
      }

      if (!Number.isFinite(delta)) {
        throw new Error("No valid shelter assignment");
      }

      for (let j = 0; j <= m; j++) {
        if (used[j]) {
          u[p[j]] += delta;
          v[j] -= delta;
        } else {
          minv[j] -= delta;
        }
      }

      j0 = j1;

    } while (p[j0] !== 0);

    do {
      const j1 = way[j0];

      p[j0] = p[j1];
      j0 = j1;

    } while (j0 !== 0);
  }

  let total = 0;

  for (let j = 1; j <= m; j++) {
    if (p[j] !== 0) {
      total += costs[p[j] - 1][j - 1];
    }
  }

  return total;
}

// Solve one region
function solveRegion(grid) {
  const robots = [];
  const shelters = [];

  // Find all robots and shelters
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === "@") {
        robots.push([r, c]);
      }

      if (grid[r][c] === "S") {
        shelters.push([r, c]);
      }
    }
  }

  if (robots.length === 0) return 0;

  if (robots.length > shelters.length) {
    throw new Error("Not enough shelters");
  }

  // Build the distance matrix
  const costs = robots.map(robot => {
    const distances = bfs(grid, robot);

    return shelters.map(([r, c]) => distances[r][c]);
  });

  // Find the optimal assignment
  return hungarian(costs);
}

export function solvePartOne(regions) {
  let product = 1n;

  for (const region of regions) {
    const minimum = solveRegion(region);

    product *= BigInt(minimum);
  }

  return product.toString();
}
