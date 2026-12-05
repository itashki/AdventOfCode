#!/usr/bin/env bun
import input from "./input" with { type: "txt" };

function parseInput(input: string) {
  return input
    .trim()
    .split(" ")
    .map((s) => {
      const appendMatched = s.match(/\[(\d+)\]/);
      if (appendMatched) {
        return (n: number) =>
          n === 0
            ? Number(appendMatched[1])
            : Number(n.toString() + Number(appendMatched[1]));
      }
      const multiplyMatched = s.match(/\[\*(\d+)\]/);
      if (multiplyMatched) {
        return (n: number) => n * Number(multiplyMatched[1]);
      }
      const divideMatched = s.match(/\[\/(\d+)\]/);
      if (divideMatched) {
        return (n: number) => Math.floor(n / Number(divideMatched[1]));
      }
      const replaceMatched = s.match(/\[(\d+)->(\d+)\]/);
      if (replaceMatched) {
        return (n: number) =>
          Number(n.toString().replaceAll(replaceMatched[1], replaceMatched[2]));
      }
      if (s === "[oct]") {
        return (n: number) => Number(n.toString(8));
      }
      return (n: number) => Number(n.toString().slice(0, -1));
    });
}

function part1(input: ReturnType<typeof parseInput>) {
  const achieved = new Set<number>();
  achieved.add(0);
  for (let i = 0; i < input.length; i++) {
    const step1 = input[i](0);
    achieved.add(step1);
    for (let j = 0; j < input.length; j++) {
      const step2 = input[j](step1);
      achieved.add(step2);
      for (let k = 0; k < input.length; k++) {
        const step3 = input[k](step2);
        achieved.add(step3);
      }
    }
  }
  return [...achieved].reduce((sum, n) => sum + n, 0);
}

function part2(input: ReturnType<typeof parseInput>) {
  const achieved = new Set<number>();
  achieved.add(0);
  const stack = [0];
  while (stack.length > 0) {
    const current = stack.pop()!;
    input.forEach((button) => {
      const next = button(current);
      if (next.toString().length > 4) return;
      if (achieved.has(next)) return;
      achieved.add(next);
      stack.push(next);
    });
  }
  return [...achieved].reduce((sum, n) => sum + n, 0);
}

console.log(part1(parseInput(input)));
console.log(part2(parseInput(input)));
