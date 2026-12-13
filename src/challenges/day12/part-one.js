const DIRECTIONS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

function key(r, c) {
  return `${r},${c}`;
}

function coordinates(id) {
  return id.split(",").map(Number);
}

// Add a weighted edge
function addEdge(graph, a, b, weight = 1) {
  if (a === b) return;

  const previous = graph.get(a).get(b) ?? Infinity;
  const distance = Math.min(previous, weight);

  graph.get(a).set(b, distance);
  graph.get(b).set(a, distance);
}

// Remove unnecessary nodes and compress corridors
function compressGraph(graph, ports) {
  const queue = [];

  for (const [id, neighbors] of graph) {
    if (!ports.has(id) && neighbors.size <= 2) {
      queue.push(id);
    }
  }

  for (let i = 0; i < queue.length; i++) {
    const id = queue[i];

    if (!graph.has(id) || ports.has(id)) continue;

    const neighbors = [...graph.get(id)];

    if (neighbors.length > 2) continue;

    graph.delete(id);

    for (const [neighbor] of neighbors) {
      graph.get(neighbor).delete(id);
    }

    // Replace two edges with one weighted edge
    if (neighbors.length === 2) {
      const [[a, wa], [b, wb]] = neighbors;

      addEdge(graph, a, b, wa + wb);
    }

    for (const [neighbor] of neighbors) {
      if (
        !ports.has(neighbor) &&
        graph.get(neighbor).size <= 2
      ) {
        queue.push(neighbor);
      }
    }
  }

  // Remove components with fewer than two boundary ports
  const visited = new Set();

  for (const id of graph.keys()) {
    if (visited.has(id)) continue;

    const component = [id];
    visited.add(id);

    let portCount = 0;

    for (let i = 0; i < component.length; i++) {
      const current = component[i];

      if (ports.has(current)) {
        portCount++;
      }

      for (const neighbor of graph.get(current).keys()) {
        if (visited.has(neighbor)) continue;

        visited.add(neighbor);
        component.push(neighbor);
      }
    }

    if (portCount < 2) {
      for (const node of component) {
        graph.delete(node);
        ports.delete(node);
      }
    }
  }

  return { graph, ports };
}

// Build the graph of a mundane room
function buildMundaneRoom(grid) {
  const size = grid.length;
  const graph = new Map();
  const ports = new Set();

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] !== ".") continue;

      const id = key(r, c);

      graph.set(id, new Map());

      if (
        r === 0 ||
        c === 0 ||
        r === size - 1 ||
        c === size - 1
      ) {
        ports.add(id);
      }
    }
  }

  for (const id of graph.keys()) {
    const [r, c] = coordinates(id);

    for (const [dr, dc] of DIRECTIONS) {
      const next = key(r + dr, c + dc);

      if (graph.has(next)) {
        addEdge(graph, id, next);
      }
    }
  }

  return {
    ...compressGraph(graph, ports),
    size,
  };
}

// Build a recursive room using compressed subrooms
function buildRecursiveRoom(template, previousRooms) {
  const tileSize = previousRooms.values().next().value.size;
  const size = template.length * tileSize;

  const graph = new Map();
  const ports = new Set();
  const boundary = new Set();

  for (let r = 0; r < template.length; r++) {
    for (let c = 0; c < template[r].length; c++) {
      const child = previousRooms.get(template[r][c]);

      const offsetR = r * tileSize;
      const offsetC = c * tileSize;

      const translate = id => {
        const [y, x] = coordinates(id);
        return key(y + offsetR, x + offsetC);
      };

      // Copy compressed nodes
      for (const id of child.graph.keys()) {
        graph.set(translate(id), new Map());
      }

      // Copy weighted edges
      for (const [id, neighbors] of child.graph) {
        for (const [neighbor, weight] of neighbors) {
          addEdge(
            graph,
            translate(id),
            translate(neighbor),
            weight
          );
        }
      }

      // Collect boundary openings
      for (const port of child.ports) {
        const id = translate(port);
        const [y, x] = coordinates(id);

        boundary.add(id);

        if (
          y === 0 ||
          x === 0 ||
          y === size - 1 ||
          x === size - 1
        ) {
          ports.add(id);
        }
      }
    }
  }

  // Connect neighboring subrooms
  for (const id of boundary) {
    const [r, c] = coordinates(id);

    if (r % tileSize === tileSize - 1) {
      const next = key(r + 1, c);

      if (boundary.has(next)) {
        addEdge(graph, id, next);
      }
    }

    if (c % tileSize === tileSize - 1) {
      const next = key(r, c + 1);

      if (boundary.has(next)) {
        addEdge(graph, id, next);
      }
    }
  }

  return {
    ...compressGraph(graph, ports),
    size,
  };
}

// Find shortest path from left to right
function dijkstra(room) {
  const { graph, ports, size } = room;

  const distances = new Map();
  const visited = new Set();
  const queue = [];

  // All left-side openings are possible starting points
  for (const id of ports) {
    const [, c] = coordinates(id);

    if (c === 0) {
      distances.set(id, 0);
      queue.push([0, id]);
    }
  }

  while (queue.length > 0) {
    queue.sort((a, b) => b[0] - a[0]);

    const [distance, id] = queue.pop();

    if (visited.has(id)) continue;

    visited.add(id);

    const [, c] = coordinates(id);

    if (ports.has(id) && c === size - 1) {
      return distance;
    }

    for (const [neighbor, weight] of graph.get(id)) {
      const nextDistance = distance + weight;

      if (
        nextDistance <
        (distances.get(neighbor) ?? Infinity)
      ) {
        distances.set(neighbor, nextDistance);

        queue.push([nextDistance, neighbor]);
      }
    }
  }

  throw new Error("No path found");
}

export function solvePartOne(rooms) {
  let expandedRooms = new Map();

  // Level 0: mundane rooms
  for (const [name, room] of rooms) {
    expandedRooms.set(
      name,
      buildMundaneRoom(room.mundane)
    );
  }

  // Initial recursive deployment + 8 expansions
  for (let level = 1; level <= 9; level++) {
    const nextRooms = new Map();

    for (const [name, room] of rooms) {
      nextRooms.set(
        name,
        buildRecursiveRoom(
          room.recursive,
          expandedRooms
        )
      );
    }

    expandedRooms = nextRooms;

    console.log(`Level ${level} completed`);
  }

  return dijkstra(expandedRooms.get("T"));
}
