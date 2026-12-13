function checkCondition(acc, condition) {
  if (!condition) return true;

  switch (condition.operator) {
    case "<":
      return acc < condition.value;

    case ">":
      return acc > condition.value;

    default:
      throw new Error("Invalid condition");
  }
}

function executeInstruction(acc, instruction) {
  const { operation, value, condition } = instruction;

  if (!checkCondition(acc, condition)) {
    return acc;
  }

  switch (operation) {
    case "ADD":
      return acc + value;

    case "SUBTRACT":
      return value - acc;

    default:
      throw new Error("Invalid operation");
  }
}

export function solvePartOne(instructions) {
  let acc = 2026n;

  for (const instruction of instructions) {
    acc = executeInstruction(acc, instruction);
  }

  return acc.toString();
}
