#!/usr/bin/env bun
import input from "./input" with { type: "txt" };

function APPEND(d: number) {
  return (n: number) => {
    if (n === 0) return d;
    return Number(n.toString() + d);
  };
}

function MULTIPLY(d: number) {
  return (n: number) => n * d;
}

function DIVIDE(d: number) {
  return (n: number) => Math.floor(n / d);
}

function REPLACE(a: number, b: number) {
  return (n: number) =>
    Number(n.toString().replaceAll(a.toString(), b.toString()));
}

function OCT(n: number) {
  return Number(n.toString(8));
}

function BKSP(n: number) {
  return Number(n.toString().slice(0, -1));
}

function parseInput(input: string) {
  return input
    .trim()
    .split(" ")
    .map((s) => {
      if (/\[\d\]/.test(s)) {
        const matched = s.match(/\[(\d)\]/)
        if (!matched) throw("че за хуйня")
        return APPEND(Number(matched[1]));
      }
      if (/\[\*\d\]/.test(s)) {
        const matched = s.match(/\[\*(\d)\]/)
        if (!matched) throw("че за хуйня")
        return MULTIPLY(Number(matched[1]));
      }
      if (/\[\/\d\]/.test(s)) {
        const matched = s.match(/\[\/(\d)\]/)
        if (!matched) throw("че за хуйня")
        return DIVIDE(Number(matched[1]));
      }
      if (/\[\d->\d\]/.test(s)) {
        const matched = s.match(/\[(\d)->(\d)\]/)
        if (!matched) throw("че за хуйня")
        return REPLACE(Number(matched[1]), Number(matched[2]));
      }
      if (/\[oct\]/.test(s)) {
        return OCT;
      }
      if (/\[bksp\]/.test(s)) {
        return BKSP;
      }
      throw Error("че за хуйня");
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
  const step = (n: number) => {
    for (let i = 0; i < input.length; i++) {
      const next = input[i](n);
      if (next.toString().length > 4) continue;
      if (achieved.has(next)) continue;
      achieved.add(next);
      step(next);
    }
  };
  step(0);
  return [...achieved].reduce((sum, n) => sum + n, 0);
}

console.log(part1(parseInput(input)));
console.log(part2(parseInput(input)));
