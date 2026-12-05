export function parseInput(input) {
  return [...input.matchAll(/\[([^\]]+)\]/g)]
    .map(match => match[1]);
}
