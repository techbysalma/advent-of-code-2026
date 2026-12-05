import { parseInput } from './parser.js';
import { solvePartOne } from './part-one.js';
import { solvePartTwo } from './part-two.js';

async function main() {
  try {
    const response = await fetch(
      'http://127.0.0.1:3000/api/input/2026/3'
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const input = await response.text();
    const grid = parseInput(input);

    const resultPartOne = solvePartOne(grid);
    const resultPartTwo = solvePartTwo(grid);

    console.log('Day 03 - Part One:', resultPartOne);
    console.log('Day 03 - Part Two:', resultPartTwo);

    document.getElementById('day3-part-one').textContent =
      resultPartOne;

    document.getElementById('day3-part-two').textContent =
      resultPartTwo;

  } catch (error) {
    console.error(error);

    document.getElementById('day3-part-one').textContent =
      error.message;

    document.getElementById('day3-part-two').textContent =
      error.message;
  }
}

main();