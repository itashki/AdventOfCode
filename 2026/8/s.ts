#!/usr/bin/env bun
import input from "./input" with { type: "txt" };

function parseInput(input: string) {
  const lines = input.trim().split("\n");
  return {
    seed: lines[0].split(": ")[1],
    start: Number(lines[1].split(": ")[1]),
    length: Number(lines[2].split(": ")[1]),
  };
}

function part1(input: ReturnType<typeof parseInput>) {
  const { seed, start, length } = input;
  let line = seed;
  for (let i = 0; line.length < start + length - 1; i++) {
    line += line
      .slice(i, i * 2 + 1)
      .split("")
      .reverse()
      .join("");
  }
  return line.slice(start - 1, start + length - 1);
}

function part2(input: ReturnType<typeof parseInput>) {
  const { seed, start: oldStart, length } = input;
  const start = oldStart + 100_000_000_000_000;
  return Array(length)
    .fill(0)
    .map((_, i) => {
      let index = i + start - 1;
      while (index >= seed.length) {
        const step = Math.ceil(
          (1 + Math.sqrt(1 - 8 * (seed.length - index - 1))) / 2,
        );
        index = 0.5 * (step ** 2 + step) + seed.length - index - 3;
      }
      return seed[index];
    })
    .join("");
}

console.log(part1(parseInput(input)));
console.log(part2(parseInput(input)));
