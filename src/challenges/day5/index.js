import { parseInput } from './parser.js';
import { solvePartOne } from './part-one.js';
import { solvePartTwo } from './part-two.js';

async function main() {
  try {
    const response = await fetch(
      'http://127.0.0.1:3000/api/input/2026/5'
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const input = await response.text();
    const buttons = parseInput(input);

    const resultPartOne = solvePartOne(buttons);
    const resultPartTwo = solvePartTwo(buttons);

    document.getElementById('day5-part-one').textContent =
      resultPartOne.toString();

    document.getElementById('day5-part-two').textContent =
      resultPartTwo.toString();

  } catch (error) {
    console.error(error);

    document.getElementById('day5-part-one').textContent =
      error.message;

    document.getElementById('day5-part-two').textContent =
      error.message;
  }
}

main();
