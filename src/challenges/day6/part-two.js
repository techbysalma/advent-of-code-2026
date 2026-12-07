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

export function solvePartTwo(graph) {
  const size = Math.sqrt(graph.size);
  const length = size - 1;

  // Find the four corners
  const corners = [...graph.keys()].filter(
    id => graph.get(id).size === 2
  );

  const cornerA = corners[0];
  const distancesA = bfs(graph, cornerA);

  // Find an adjacent corner
  const cornerB = corners.find(
    id => distancesA.get(id) === length
  );

  const distancesB = bfs(graph, cornerB);

  // Reconstruct the grid coordinates
  const positions = new Map();

  for (const id of graph.keys()) {
    const dA = distancesA.get(id);
    const dB = distancesB.get(id);

    const x = (dA - dB + length) / 2;
    const y = dA - x;

    positions.set(id, [x, y]);
  }

  // All possible rotations and reflections
  const transformations = [
    (x, y) => [x, y],
    (x, y) => [-y, x],
    (x, y) => [-x, -y],
    (x, y) => [y, -x],
    (x, y) => [-x, y],
    (x, y) => [x, -y],
    (x, y) => [y, x],
    (x, y) => [-y, -x]
  ];

  const knownPositions = new Map([
    ["1", [47, 30]],
    ["2", [29, 59]],
    ["3", [56, 35]]
  ]);

  for (const transform of transformations) {
    const [x1, y1] = transform(
      ...positions.get("1")
    );

    // Calculate the translation
    const offsetX = 47 - x1;
    const offsetY = 30 - y1;

    // Check the three known positions
    const isValid = [...knownPositions].every(
      ([id, [expectedX, expectedY]]) => {
        const [x, y] = transform(
          ...positions.get(id)
        );

        return (
          x + offsetX === expectedX &&
          y + offsetY === expectedY
        );
      }
    );

    if (isValid) {
      const [x, y] = transform(
        ...positions.get("2026")
      );

      return `${x + offsetX},${y + offsetY}`;
    }
  }

  throw new Error("No valid orientation found");
}
