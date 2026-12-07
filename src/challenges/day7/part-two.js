export function solvePartTwo(input) {
  const equations = [];
  const names = new Map();
  const EPSILON = 1e-10;

  function getIndex(name) {
    if (!names.has(name)) {
      names.set(name, names.size);
    }

    return names.get(name);
  }

  function addEquation(terms, x = 0, y = 0) {
    equations.push({
      terms: terms.map(([name, coefficient]) => [
        getIndex(name),
        coefficient
      ]),
      x,
      y
    });
  }

  // Build the system of linear equations
  for (const line of input.trim().split(/\r?\n/)) {
    let match;

    if (
      (match = line.match(
        /^([A-Z]+) is at ([+-]?\d+),([+-]?\d+)$/
      ))
    ) {
      const [, name, x, y] = match;

      addEquation([[name, 1]], Number(x), Number(y));

    } else if (
      (match = line.match(
        /^([A-Z]+) is ([+-]?\d+),([+-]?\d+) from ([A-Z]+)$/
      ))
    ) {
      const [, name, dx, dy, reference] = match;

      addEquation(
        [[name, 1], [reference, -1]],
        Number(dx),
        Number(dy)
      );

    } else if (
      (match = line.match(
        /^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$/
      ))
    ) {
      const [, name, first, second] = match;

      addEquation([
        [name, 2],
        [first, -1],
        [second, -1]
      ]);
    }
  }

  const n = names.size;

  // Build the augmented matrix
  const matrix = equations.map(({ terms, x, y }) => {
    const row = new Float64Array(n + 2);

    for (const [index, coefficient] of terms) {
      row[index] += coefficient;
    }

    row[n] = x;
    row[n + 1] = y;

    return row;
  });

  const pivots = new Map();
  let pivotRow = 0;

  // Gauss-Jordan elimination
  for (
    let col = 0;
    col < n && pivotRow < matrix.length;
    col++
  ) {
    let best = pivotRow;

    for (let r = pivotRow + 1; r < matrix.length; r++) {
      if (
        Math.abs(matrix[r][col]) >
        Math.abs(matrix[best][col])
      ) {
        best = r;
      }
    }

    if (Math.abs(matrix[best][col]) < EPSILON) {
      continue;
    }

    [matrix[pivotRow], matrix[best]] =
      [matrix[best], matrix[pivotRow]];

    const pivot = matrix[pivotRow][col];

    for (let c = col; c < n + 2; c++) {
      matrix[pivotRow][c] /= pivot;
    }

    for (let r = 0; r < matrix.length; r++) {
      if (r === pivotRow) continue;

      const factor = matrix[r][col];

      if (Math.abs(factor) < EPSILON) continue;

      for (let c = col; c < n + 2; c++) {
        matrix[r][c] -= factor * matrix[pivotRow][c];
      }
    }

    pivots.set(col, pivotRow);
    pivotRow++;
  }

  // Find the coordinates of X
  const target = names.get("X");

  if (!pivots.has(target)) {
    throw new Error("Unable to resolve X");
  }

  const row = matrix[pivots.get(target)];

  // Check that X has a unique solution
  for (let col = 0; col < n; col++) {
    if (col !== target && Math.abs(row[col]) > EPSILON) {
      throw new Error("X has no unique solution");
    }
  }

  const x = Math.round(row[n]);
  const y = Math.round(row[n + 1]);

  return `${x},${y}`;
}
