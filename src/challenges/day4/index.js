import { parseInput } from './parser.js';
import { solvePartOne } from './part-one.js';
import { solvePartTwo } from './part-two.js';

async function main() {
  try {
    const response = await fetch(
      'http://127.0.0.1:3000/api/input/2026/4'
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const input = await response.text();
    const barcodes = parseInput(input);

    const resultPartOne = solvePartOne(barcodes);
    const resultPartTwo = solvePartTwo(barcodes);

    document.getElementById('day4-part-one').textContent =
      resultPartOne;

    document.getElementById('day4-part-two').textContent =
      resultPartTwo;

  } catch (error) {
    console.error(error);

    document.getElementById('day4-part-one').textContent =
      error.message;

    document.getElementById('day4-part-two').textContent =
      error.message;
  }
}

main();