function findCharacter(seed, position) {
  const seedLength = BigInt(seed.length);

  // Go backwards until reaching the original seed
  while (position >= seedLength) {
    // Find the step containing the character
    let low = 1n;
    let high = 1n;

    function lengthAfter(step) {
      return seedLength + (step * (step + 1n)) / 2n;
    }

    // Find an upper bound
    while (lengthAfter(high) <= position) {
      high *= 2n;
    }

    // Binary search
    while (low < high) {
      const mid = (low + high) / 2n;

      if (lengthAfter(mid) <= position) {
        low = mid + 1n;
      } else {
        high = mid;
      }
    }

    const step = low;

    // Length before the current step
    const previousLength =
      seedLength + (step * (step - 1n)) / 2n;

    // Position inside the appended substring
    const offset = position - previousLength;

    // Find the original character before reversal
    position = 2n * step - 2n - offset;
  }

  return seed[Number(position)];
}

export function solvePartTwo({
  seed,
  passwordStart,
  passwordLength
}) {
  const startIndex =
    BigInt(passwordStart) + 100000000000000n - 1n;

  let password = "";

  for (let i = 0n; i < BigInt(passwordLength); i++) {
    password += findCharacter(seed, startIndex + i);
  }

  return password;
}
