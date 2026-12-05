export function solvePartOne(grid) {
  const rows = grid.length;
  const cols = grid[0].length;

  let totalSquares = 0;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {

      // Skip empty cells
      if (grid[row][col] !== '#') {
        continue;
      }

      // Calculate the maximum possible square size
      const maxSize = Math.min(
        rows - row - 1,
        cols - col - 1
      );

      // Check every possible square size
      for (let size = 1; size <= maxSize; size++) {

        if (
          grid[row][col + size] === '#' &&
          grid[row + size][col] === '#' &&
          grid[row + size][col + size] === '#'
        ) {
          totalSquares++;
        }
      }
    }
  }

  return totalSquares;
}
