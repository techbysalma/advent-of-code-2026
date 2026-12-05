import { findMinimumInstructions } from './part-one.js';

export function solvePartTwo(barcodes) {
  const barcode = barcodes.join('');

  return findMinimumInstructions(barcode);
}
