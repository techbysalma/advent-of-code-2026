import { parseInput } from './parser.js';
import { solvePartOne } from './part-one.js';

async function main() {
  const response = await fetch(
    'https://adventofcode.com/2026/day/1/input'
  );

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  const input = await response.text();

  console.log('Raw input:', input);

  const ids = parseInput(input);

  console.log('Parsed input:', ids);

  const result = solvePartOne(ids);

  console.log('Part One Result:', result);

  document.getElementById('result').textContent = result;
}

main().catch(console.error);
