const DIRECTIONS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

// Priority queue for A* search
class MinHeap {
  constructor() {
    this.items = [];
  }

  get size() {
    return this.items.length;
  }

  push(item) {
    const items = this.items;
    items.push(item);

    let i = items.length - 1;

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);

      if (items[parent].priority <= items[i].priority) {
        break;
      }

      [items[parent], items[i]] = [
        items[i],
        items[parent],
      ];

      i = parent;
    }
  }

  pop() {
    const items = this.items;
    const first = items[0];
    const last = items.pop();

    if (items.length === 0) {
      return first;
    }

    items[0] = last;

    let i = 0;

    while (true) {
      let smallest = i;

      const left = 2 * i + 1;
      const right = 2 * i + 2;

      if (
        left < items.length &&
        items[left].priority < items[smallest].priority
      ) {
        smallest = left;
      }

      if (
        right < items.length &&
        items[right].priority < items[smallest].priority
      ) {
        smallest = right;
      }

      if (smallest === i) break;

      [items[i], items[smallest]] = [
        items[smallest],
        items[i],
      ];

      i = smallest;
    }

    return first;
  }
}

// Prepare robots, shelters and possible moves
function prepareRegion(grid) {
  const robots = [];
  const shelters = new Set();
  const positions = [];
  const ids = new Map();

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === "#") continue;

      const id = positions.length;

      positions.push([r, c]);
      ids.set(`${r},${c}`, id);

      if (grid[r][c] === "@") {
        robots.push(id);
      }

      if (grid[r][c] === "S") {
        shelters.add(id);
      }
    }
  }

  const moves = positions.map(([r, c], id) =>
    DIRECTIONS.map(([dr, dc]) =>
      ids.get(`${r + dr},${c + dc}`) ?? id
    )
  );

  return { robots, shelters, moves };
}

// Compute distance to the nearest shelter
function computeDistances(moves, shelters) {
  const distances = Array(moves.length).fill(Infinity);
  const queue = [...shelters];

  for (const shelter of shelters) {
    distances[shelter] = 0;
  }

  for (let i = 0; i < queue.length; i++) {
    const position = queue[i];

    for (const next of moves[position]) {
      if (distances[next] !== Infinity) continue;

      distances[next] = distances[position] + 1;
      queue.push(next);
    }
  }

  return distances;
}

// Estimate minimum remaining instructions
function heuristic(robots, distances) {
  let maximum = 0;

  for (const robot of robots) {
    maximum = Math.max(maximum, distances[robot]);
  }

  return maximum;
}

// Create a unique state key
function serialize(robots) {
  return robots.join(",");
}

// Solve a region using A* search
function solveRegion(grid) {
  const { robots, shelters, moves } = prepareRegion(grid);

  if (robots.length === 0) return 0;

  if (robots.length > shelters.size) {
    throw new Error("Not enough shelters");
  }

  const distances = computeDistances(moves, shelters);

  const queue = new MinHeap();
  const visited = new Map();

  const initial = robots.sort((a, b) => a - b);
  const initialKey = serialize(initial);
  const initialEstimate = heuristic(initial, distances);

  if (!Number.isFinite(initialEstimate)) {
    throw new Error("A robot cannot reach any shelter");
  }

  queue.push({
    robots: initial,
    steps: 0,
    priority: initialEstimate,
    key: initialKey,
  });

  visited.set(initialKey, 0);

  while (queue.size > 0) {
    const current = queue.pop();

    if (current.steps !== visited.get(current.key)) {
      continue;
    }

    // Check whether all robots are in shelters
    if (current.robots.every(robot => shelters.has(robot))) {
      return current.steps;
    }

    // Broadcast each possible instruction
    for (let direction = 0; direction < 4; direction++) {
      const next = current.robots
        .map(robot => moves[robot][direction])
        .sort((a, b) => a - b);

      // Reject overlapping robots
      if (new Set(next).size !== next.length) {
        continue;
      }

      const key = serialize(next);
      const steps = current.steps + 1;

      if ((visited.get(key) ?? Infinity) <= steps) {
        continue;
      }

      const estimate = heuristic(next, distances);

      if (!Number.isFinite(estimate)) {
        continue;
      }

      visited.set(key, steps);

      queue.push({
        robots: next,
        steps,
        priority: steps + estimate,
        key,
      });
    }
  }

  throw new Error("No solution found for this region");
}

export function solvePartTwo(regions) {
  let product = 1n;

  for (let i = 0; i < regions.length; i++) {
    console.log(`Processing region ${i + 1}`);

    const minimum = solveRegion(regions[i]);

    console.log(`Region ${i + 1}: ${minimum}`);

    product *= BigInt(minimum);
  }

  return product.toString();
}
