import { parseInput } from "./parser.js";
import { solvePartOne } from "./part-one.js";

async function main() {
  try {
    const response = await fetch(
      "http://localhost:3000/api/input/2026/12"
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const input = await response.text();
    const rooms = parseInput(input);

    const resultPartOne = solvePartOne(rooms);

    document.getElementById("day12-part-one")
      .textContent = resultPartOne;
    
    await new Promise(resolve => setTimeout(resolve, 0));


  } catch (error) {
    console.error(error);

    document.getElementById("day12-part-one")
      .textContent = error.message;
  }
}

main();
