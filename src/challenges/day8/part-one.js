export function solvePartOne({
  seed,
  passwordStart,
  passwordLength
}) {
  let sequence = seed;
  let step = 1;

  const startIndex = passwordStart - 1;
  const endIndex = startIndex + passwordLength;

  while (sequence.length < endIndex) {
    // Extract the characters
    const substring = sequence.slice(
      step - 1,
      step - 1 + step
    );

    // Reverse the characters
    const reversed = substring
      .split("")
      .reverse()
      .join("");

    // Append the reversed substring
    sequence += reversed;

    step++;
  }

  // Extract the password
  return sequence.slice(startIndex, endIndex);
}
