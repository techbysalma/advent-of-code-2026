function isValidPattern(barcode, period) {
  const pattern = Array(period).fill('?');

  for (let i = 0; i < barcode.length; i++) {
    const color = barcode[i];

    if (color === '?') continue;

    const index = i % period;

    if (
      pattern[index] !== '?' &&
      pattern[index] !== color
    ) {
      return false;
    }

    pattern[index] = color;
  }

  return true;
}

export function findMinimumInstructions(barcode) {
  for (let period = 1; period <= barcode.length; period++) {
    if (isValidPattern(barcode, period)) {
      return period;
    }
  }

  return barcode.length;
}

export function solvePartOne(barcodes) {
  return barcodes.reduce(
    (total, barcode) =>
      total + findMinimumInstructions(barcode),
    0
  );
}
