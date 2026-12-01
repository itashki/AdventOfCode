#!/usr/bin/env bun
import input from "./input" with { type: "txt" };

function parseInput(input: string) {
  return input
    .trim()
    .split("\n")
    .map((line) => line.split(""));
}

function part1(input: ReturnType<typeof parseInput>) {}

function part2(input: ReturnType<typeof parseInput>) {}

console.log(part1(parseInput(input)));
console.log(part2(parseInput(input)));
