export function solvePartTwo(regions) {
  let product = 1n;

  for (const [index, grid] of regions.entries()) {
    const result = solveRegion(grid);

    console.log(`Region ${index + 1}:`, result);

    product *= BigInt(result);
  }

  return product.toString();
}

function solveRegion(grid) {
  const height = grid.length;
  const width = grid[0].length;
  const size = height * width;

  const robots = [];
  const shelters = new Set();

  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1]
  ];

  const moves = Array.from(
    { length: size },
    () => new Int32Array(4)
  );

  // Identify robots, shelters and possible moves
  for (let r = 0; r < height; r++) {
    for (let c = 0; c < width; c++) {
      const position = r * width + c;

      if (grid[r][c] === "@") {
        robots.push(position);
      }

      if (grid[r][c] === "S") {
        shelters.add(position);
      }

      if (grid[r][c] === "#") continue;

      for (let d = 0; d < 4; d++) {
        const [dr, dc] = directions[d];

        const nr = r + dr;
        const nc = c + dc;

        const valid =
          nr >= 0 &&
          nr < height &&
          nc >= 0 &&
          nc < width &&
          grid[nr][nc] !== "#";

        moves[position][d] = valid
          ? nr * width + nc
          : position;
      }
    }
  }

  // Compute shortest distances to shelters
  const distances = new Int32Array(size).fill(-1);
  const queue = [...shelters];

  for (const shelter of shelters) {
    distances[shelter] = 0;
  }

  for (let i = 0; i < queue.length; i++) {
    const position = queue[i];

    for (const next of moves[position]) {
      if (distances[next] !== -1) continue;

      distances[next] = distances[position] + 1;
      queue.push(next);
    }
  }

  // Estimate the minimum remaining instructions
  function heuristic(positions) {
    let maximum = 0;

    for (const position of positions) {
      const distance = distances[position];

      if (distance === -1) return Infinity;

      maximum = Math.max(maximum, distance);
    }

    return maximum;
  }

  // Broadcast the same direction to every robot
  function broadcast(positions, direction) {
    const ordered = [...positions];

    if (direction === 1 || direction === 3) {
      ordered.reverse();
    }

    const occupied = new Set(positions);
    const nextPositions = [];

    for (const position of ordered) {
      const target = moves[position][direction];

      if (
        target !== position &&
        !occupied.has(target)
      ) {
        occupied.delete(position);
        occupied.add(target);

        nextPositions.push(target);
      } else {
        nextPositions.push(position);
      }
    }

    return nextPositions.sort((a, b) => a - b);
  }

  const start = robots.sort((a, b) => a - b);

  let threshold = heuristic(start);

  const path = new Set();
  const FOUND = -1;

  // Limit memory consumption
  const MAX_CACHE_SIZE = 200000;

  function search(positions, depth, bound, cache) {
    const estimate = heuristic(positions);
    const cost = depth + estimate;

    if (cost > bound) return cost;

    if (estimate === 0) return FOUND;

    const key = positions.join(",");

    if (path.has(key)) return Infinity;

    const previousDepth = cache.get(key);

    if (
      previousDepth !== undefined &&
      previousDepth <= depth
    ) {
      return Infinity;
    }

    if (cache.size < MAX_CACHE_SIZE) {
      cache.set(key, depth);
    }

    path.add(key);

    let minimum = Infinity;
    const candidates = [];

    for (let direction = 0; direction < 4; direction++) {
      const next = broadcast(positions, direction);
      const nextKey = next.join(",");

      if (nextKey === key) continue;
      if (path.has(nextKey)) continue;

      candidates.push({
        positions: next,
        estimate: heuristic(next)
      });
    }

    // Explore the most promising states first
    candidates.sort((a, b) => a.estimate - b.estimate);

    for (const candidate of candidates) {
      const result = search(
        candidate.positions,
        depth + 1,
        bound,
        cache
      );

      if (result === FOUND) {
        path.delete(key);
        return FOUND;
      }

      minimum = Math.min(minimum, result);
    }

    path.delete(key);

    return minimum;
  }

  // Iterative Deepening A*
  while (Number.isFinite(threshold)) {
    const cache = new Map();

    path.clear();

    console.log("Searching with threshold:", threshold);

    const result = search(
      start,
      0,
      threshold,
      cache
    );

    if (result === FOUND) {
      return threshold;
    }

    threshold = result;
  }

  throw new Error("No solution found");
}
