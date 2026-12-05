export function solvePartTwo(grid) {
  const trees = [];

  // Step 1: Collect all tree coordinates
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] === '#') {
        trees.push([x, y]);
      }
    }
  }

  let totalSquares = 0;

  // Step 2: Examine every ordered pair of trees
  for (let i = 0; i < trees.length; i++) {
    for (let j = 0; j < trees.length; j++) {

      if (i === j) continue;

      const [x1, y1] = trees[i];
      const [x2, y2] = trees[j];

      // Step 3: Calculate the side vector
      const dx = x2 - x1;
      const dy = y2 - y1;

      // Step 4: Rotate the vector by 90 degrees
      const x3 = x1 - dy;
      const y3 = y1 + dx;

      const x4 = x2 - dy;
      const y4 = y2 + dx;

      // Step 5: Check the two remaining corners
      if (
        grid[y3]?.[x3] === '#' &&
        grid[y4]?.[x4] === '#'
      ) {
        totalSquares++;
      }
    }
  }

  // Step 6: Remove duplicate counts
  return totalSquares / 4;
}
