import { parseInput } from './parser.js';
import { solvePartOne } from './part-one.js';
import { solvePartTwo } from './part-two.js';

async function main() {
  try {
    const response = await fetch(
      'http://127.0.0.1:3000/api/input/2026/1'
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const input = await response.text();

    const ids = parseInput(input);

    const partOneresult = solvePartOne(ids);
    const partTworesult = solvePartTwo(ids);

    document.getElementById('day1-part-one').textContent = partOneresult;
    document.getElementById('day1-part-two').textContent = partTworesult;

  } catch (error) {
    console.error(error);
    
    document.getElementById('day2-part-one').textContent =
      error.message;

    document.getElementById('day2-part-two').textContent =
      error.message;
  }
}

main();
