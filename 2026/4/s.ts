#!/usr/bin/env bun
import input from "./input" with { type: "txt" };

function parseInput(input: string) {
  return input
    .trim()
    .split("\n")
    .map((row) => row.split(""));
}

function findInstruction(s: string[]) {
  length: for (let length = 1; length < s.length; length++) {
    let instruction = "?".repeat(length).split("");
    for (let cursor = 0; cursor < s.length; cursor += length) {
      for (let i = 0; (i < length) && (cursor + i < s.length); i++) {
        if (instruction[i] === s[cursor + i]) continue;
        if (s[cursor + i] === "?") continue;
        if (instruction[i] === "?") {
          instruction[i] = s[cursor + i];
          continue;
        }
        continue length;
      }
    }
    return length;
  }
  return s.length;
}

function part1(input: ReturnType<typeof parseInput>) {
  return input.reduce((acc, s) => acc + findInstruction(s), 0);
}

function part2(input: ReturnType<typeof parseInput>) {
  return findInstruction(input.flat())
}

console.log(part1(parseInput(input)));
console.log(part2(parseInput(input)));
