import { parseInput } from './parser.js';
import { solvePartOne } from './part-one.js';

document
  .getElementById('solve')
  .addEventListener('click', () => {

    const input = document.getElementById('input').value;

    const ids = parseInput(input);

    const result = solvePartOne(ids);

    document.getElementById('result').textContent = result;
});
