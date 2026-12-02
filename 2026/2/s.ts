#!/usr/bin/env bun
import input from "./input" with { type: "txt" };

const COLORS = "roygbv";

function parseInput(input: string) {
  return input.trim().split("");
}

function generateLookUpTable() {
  const table: Record<string, Record<string, number>> = {};
  for (let i = 0; i < COLORS.length; i++) {
    table[COLORS[i]] = {};
    for (let j = 0; j < COLORS.length; j++) {
      table[COLORS[i]][COLORS[j]] = (j + 6 - i) % 6 || COLORS.length;
    }
  }
  return table;
}

function part1(input: ReturnType<typeof parseInput>) {
  const lookUpTable = generateLookUpTable();
  return input.reduce(
    (acc, command, i, input) => acc + lookUpTable[input[i - 1] ?? "r"][command],
    0,
  );
}

function part2(input: ReturnType<typeof parseInput>) {
  const lookUpTable = generateLookUpTable();
  return input
    .toSorted((a, b) => "rvbgyo".indexOf(a) - "rvbgyo".indexOf(b))
    .reduce(
      (acc, command, i, input) =>
        acc + lookUpTable[input[i - 1] ?? "r"][command],
      0,
    );
}

console.log(part1(parseInput(input)));
console.log(part2(parseInput(input)));
