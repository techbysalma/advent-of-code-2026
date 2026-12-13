export function parseInput(input) {
  return input
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map(region =>
      region
        .split(/\r?\n/)
        .map(row => row.split(""))
    );
}
