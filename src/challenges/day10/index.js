import { parseInput } from "./parser.js";
import { solvePartOne } from "./part-one.js";
import { solvePartTwo } from "./part-two.js";

async function main() {
  try {
    const response = await fetch(
      "http://localhost:3000/api/input/2026/10"
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const input = await response.text();
    const regions = parseInput(input);

    const resultPartOne = solvePartOne(regions);

    document.getElementById("day10-part-one")
      .textContent = resultPartOne;

    await new Promise(resolve => setTimeout(resolve, 0));

    const resultPartTwo = solvePartTwo(regions);

    document.getElementById("day10-part-two")
      .textContent = resultPartTwo;

  } catch (error) {
    console.error(error);

    document.getElementById("day10-part-one")
      .textContent = error.message;

    document.getElementById("day10-part-two")
      .textContent = error.message;
  }
}

main();
