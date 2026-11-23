#!/usr/bin/env bun
import { readFileSync } from "fs";
import { dirname } from "path";
import { fileURLToPath } from "url";
import { dirsArr, dirsObj } from "../../utils";

const input = readFileSync(
  dirname(fileURLToPath(import.meta.url)) + "/input",
  "utf-8",
).trim();
// const test = readFileSync("./test", "utf-8").trim();

function parseInput(input: string) {
  return input.split("").map(Number);
}

function part1(input: ReturnType<typeof parseInput>) {
  let count = 0;
  for (let i = 0; i < input.length - 1; i++) {
    if (input[i] === input[i + 1]) count += input[i];
  }
  if (input[0] === input.at(-1)) count += input[0];
  return count;
}

function part2(input: ReturnType<typeof parseInput>) {
  const steps = input.length / 2;
  let count = 0;
  for (let i = 0; i < input.length; i++) {
    if (input[i] === input[(i + steps) % input.length]) count += input[i];
  }
  return count;
}

console.log(part1(parseInput(input)));
console.log(part2(parseInput(input)));