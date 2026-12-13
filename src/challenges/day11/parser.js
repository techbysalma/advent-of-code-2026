export function parseInput(input) {
  return input
    .trim()
    .split(/\r?\n/)
    .map(line => {
      const match = line.trim().match(
        /^acc = (acc \+ (-?\d+)|(-?\d+) - acc)(?: if acc ([<>]) (-?\d+))?$/
      );

      if (!match) {
        throw new Error(`Invalid instruction: ${line}`);
      }

      return {
        operation: match[2] !== undefined
          ? "ADD"
          : "SUBTRACT",

        value: BigInt(match[2] ?? match[3]),

        condition: match[4]
          ? {
              operator: match[4],
              value: BigInt(match[5]),
            }
          : null,
      };
    });
}
