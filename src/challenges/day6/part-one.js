function bfs(graph, start) {
  const distances = new Map([[start, 0]]);
  const queue = [start];

  for (let i = 0; i < queue.length; i++) {
    const current = queue[i];

    for (const neighbor of graph.get(current)) {
      if (!distances.has(neighbor)) {

        distances.set(
          neighbor,
          distances.get(current) + 1
        );

        queue.push(neighbor);
      }
    }
  }

  return distances;
}

export function solvePartOne(graph) {

  // Calculate the grid size
  const gridSize = Math.sqrt(graph.size);

  if (graph.size === 1) {
    return [...graph.keys()][0];
  }

  // Find the four corners
  const corners = [...graph.keys()].filter(
    node => graph.get(node).size === 2
  );

  // Select the first corner
  const firstCorner = corners[0];

  const firstDistances = bfs(graph, firstCorner);

  // Distance from a corner to the center
  const targetDistance = gridSize - 1;

  // Find an adjacent corner
  const secondCorner = corners.find(
    node => firstDistances.get(node) === targetDistance
  );

  const secondDistances = bfs(graph, secondCorner);

  // Find the center of the grid
  return [...graph.keys()].find(
    node =>
      firstDistances.get(node) === targetDistance &&
      secondDistances.get(node) === targetDistance
  );
}
