import { parseInput } from './parser.js';
import { solvePartOne } from './part-one.js';
import { solvePartTwo } from './part-two.js';

async function main() {
  try {
    const response = await fetch(
      'http://127.0.0.1:3000/api/input/2026/7'
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const input = await response.text();
    const locations = parseInput(input);

    const resultPartOne = solvePartOne(locations);
    const resultPartTwo = solvePartTwo(input);

    document.getElementById('day7-part-one').textContent =
      resultPartOne;

    document.getElementById('day7-part-two').textContent =
      resultPartTwo;

  } catch (error) {
    console.error(error);

    document.getElementById('day7-part-one').textContent =
      error.message;

    document.getElementById('day7-part-two').textContent =
      error.message;
  }
}

main();
