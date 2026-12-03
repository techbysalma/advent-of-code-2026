import { fetchInput } from '../services/advent-of-code.service.js';

export async function getInput(year, day) {
  return fetchInput(year, day);
}
