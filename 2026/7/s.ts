#!/usr/bin/env bun
import input from "./input" with { type: "txt" };

function parseInput(input: string) {
  return input
    .trim()
    .split("\n")
    .map((line) => {
      const isAt = line.match(/(\w+) is at (\d+),(\d+)/);
      if (isAt)
        return {
          name: isAt[1],
          x: Number(isAt[2]),
          y: Number(isAt[3]),
        };
      const isBetween = line.match(/(\w+) is between (\w+) and (\w+)/);
      if (isBetween)
        return {
          name: isBetween[1],
          betweenA: isBetween[2],
          betweenB: isBetween[3],
        };
      const isFrom = line.match(/(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/);
      if (isFrom)
        return {
          name: isFrom[1],
          fromName: isFrom[4],
          fromX: Number(isFrom[2]),
          fromY: Number(isFrom[3]),
        };
      throw Error("че за хуйня");
    });
}

function solve(input: ReturnType<typeof parseInput>) {
  const names = [
    ...new Set(
      input.flatMap((l) =>
        [l.name, l.fromName, l.betweenA, l.betweenB].filter(Boolean),
      ),
    ),
  ] as string[];
  const col = new Map(names.map((n, i) => [n, i]));

  const rows = input.map((l) => {
    const r = new Float64Array(names.length + 2);
    if (l.betweenA !== undefined) {
      r[col.get(l.name)!] = 2;
      r[col.get(l.betweenA!)!] = -1;
      r[col.get(l.betweenB!)!] = -1;
      return r;
    }
    r[col.get(l.name)!] = 1;

    if (l.fromName) {
      r[col.get(l.fromName)!] = -1;
      r[names.length] = l.fromX!;
      r[names.length + 1] = l.fromY!;
      return r;
    }
    r[names.length] = l.x!;
    r[names.length + 1] = l.y!;
    return r;
  });

  const pivotRow = new Map<number, number>();
  for (let c = 0, rank = 0; c < names.length && rank < rows.length; c++) {
    let p = -1;
    for (let i = rank; i < rows.length; i++)
      if (
        Math.abs(rows[i][c]) > 0 &&
        (p < 0 || Math.abs(rows[i][c]) > Math.abs(rows[p][c]))
      )
        p = i;
    if (p < 0) continue;
    [rows[rank], rows[p]] = [rows[p], rows[rank]];
    const pv = rows[rank][c];
    for (let j = 0; j < names.length + 2; j++) {
      rows[rank][j] /= pv;
    }
    for (let i = 0; i < rows.length; i++) {
      if (i === rank || rows[i][c] === 0) continue;
      const f = rows[i][c];
      for (let j = 0; j < names.length + 2; j++)
        rows[i][j] -= f * rows[rank][j];
    }
    pivotRow.set(c, rank);
    rank++;
  }

  return (name: string) =>
    `${rows[pivotRow.get(col.get(name)!)!][names.length]},${rows[pivotRow.get(col.get(name)!)!][names.length + 1]}`;
}

function part1(input: ReturnType<typeof parseInput>) {
  return solve(input)("SHOVEL");
}

function part2(input: ReturnType<typeof parseInput>) {
  return solve(input)("X");
}

console.log(part1(parseInput(input)));
console.log(part2(parseInput(input)));
