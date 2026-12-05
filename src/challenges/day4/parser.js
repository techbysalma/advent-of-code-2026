export function parseInput(input) {
  return input
    .trim()
    .split(/\r?\n/)
    .map(row => row.split(''));
}
