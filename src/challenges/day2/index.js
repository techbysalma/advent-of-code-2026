import { parseInput } from './parser.js';
import { solvePartOne } from './part-one.js';
import { solvePartTwo } from './part-two.js';

async function main() {
  try {
    const response = await fetch(
      'http://127.0.0.1:3000/api/input/2026/2'
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const input = await response.text();
    const instructions = parseInput(input);

    const resultPartOne = solvePartOne(instructions);
    const resultPartTwo = solvePartTwo(instructions);

    document.getElementById('day2-part-one').textContent =
      resultPartOne;

    document.getElementById('day2-part-two').textContent =
      resultPartTwo;

  } catch (error) {
    console.error(error);
  }
}

main();
