export function parseInput(input) {
  const graph = new Map();

  const lines = input
    .trim()
    .split(/\r?\n/)
    .filter(Boolean);

  function addConnection(from, to) {
    if (!graph.has(from)) {
      graph.set(from, new Set());
    }

    graph.get(from).add(to);
  }

  for (const line of lines) {
    const [id, connections] = line.split('-');

    const neighbors = connections.split(',');

    for (const neighbor of neighbors) {

      // Undirected connections
      addConnection(id, neighbor);
      addConnection(neighbor, id);
    }
  }

  return graph;
}
