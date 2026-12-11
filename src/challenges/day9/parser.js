export function parseInput(input) {
  return input
    .trim()
    .split(/\r?\n/)
    .map(line => line.split(""));
}
