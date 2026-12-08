export function parseInput(input) {
  const [seed, start, length] = input.trim().split(/\r?\n/);

  return {
    seed: seed.split(":")[1].trim(),
    passwordStart: Number(start.split(":")[1].trim()),
    passwordLength: Number(length.split(":")[1].trim())
  };
}
