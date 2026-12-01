#!/usr/bin/env bun
import { readFileSync } from "fs";
import { dirname } from "path";
import { fileURLToPath } from "url";

const input = readFileSync(
  dirname(fileURLToPath(import.meta.url)) + "/input",
  "utf-8",
).trim();

function parseInput(input: string) {
  return input.split("\n").map(Number);
}

function part1(input: ReturnType<typeof parseInput>) {
  const count = new Map<number, number>();
  input.forEach((n) => count.set(n, count.getOrInsert(n, 0) + 1))
  const sorted = Array.from(count).toSorted(([_1, a2], [_2, b2]) => b2 - a2);
  return sorted[0][0] * sorted[1][0] * sorted[2][0];
}

function part2(input: ReturnType<typeof parseInput>) {
  const count = new Map<number, number>();
  input.forEach((n) => count.set(n, count.getOrInsert(n, 0) + 1))
  const sorted = Array.from(count).toSorted(([_1, a2], [_2, b2]) => a2 -  b2);
  return sorted[0][0] * sorted[1][0] * sorted[2][0];
}

console.log(part1(parseInput(input)));
console.log(part2(parseInput(input)));
