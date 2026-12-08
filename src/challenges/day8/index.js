import { parseInput } from "./parser.js";
import { solvePartOne } from "./part-one.js";
import { solvePartTwo } from "./part-two.js";

async function main() {
  try {
    const response = await fetch(
      "http://localhost:3000/api/input/2026/8"
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const input = await response.text();
    const data = parseInput(input);

    const resultPartOne = solvePartOne(data);
    const resultPartTwo = solvePartTwo(data);
    

    document.getElementById("day8-part-one")
      .textContent = resultPartOne;

    document.getElementById("day8-part-two")
      .textContent = resultPartTwo;

  } catch (error) {
    console.error(error);

    document.getElementById("day8-part-one")
      .textContent = error.message;

    document.getElementById("day8-part-two")
      .textContent = error.message;
  }
}

main();
