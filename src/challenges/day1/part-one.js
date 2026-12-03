export function solvePartOne(ids) {
  const frequencies = new Map();

  for (const id of ids) {
    frequencies.set(
      id,
      (frequencies.get(id) ?? 0) + 1
    );
  }

  return [...frequencies.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((product, [id]) => product * id, 1);
}
