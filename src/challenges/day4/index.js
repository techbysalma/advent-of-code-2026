import { parseInput } from './parser.js';
import { solvePartOne } from './part-one.js';

async function main() {
  try {
    const response = await fetch(
      'http://127.0.0.1:3000/api/input/2026/4'
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const input = await response.text();
    const grid = parseInput(input);
    const result = solvePartOne(grid);


    document.getElementById('day4-part-one').textContent =
      result;

  } catch (error) {
    console.error(error);

    document.getElementById('day4-part-one').textContent =
      error.message;
  }
}

main();