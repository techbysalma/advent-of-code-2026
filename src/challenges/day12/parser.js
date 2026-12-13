export function parseInput(input) {
  const rooms = new Map();

  const blocks = input
    .trim()
    .split(/(?=Room\s+")/)
    .filter(block => block.trim());

  for (const block of blocks) {
    const match = block.trim().match(
      /^Room "([^"]+)":\s*([\s\S]+)$/
    );

    if (!match) {
      throw new Error("Invalid room definition");
    }

    const [, name, content] = match;

    const [recursive, mundane] = content
      .trim()
      .split(/\r?\n\s*\r?\n/);

    rooms.set(name, {
      recursive: recursive.trim().split(/\r?\n/),
      mundane: mundane.trim().split(/\r?\n/),
    });
  }

  return rooms;
}
