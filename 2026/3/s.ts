#!/usr/bin/env bun
import input from "./input" with { type: "txt" };

interface Coordinates {
  x: number;
  y: number;
}

function parseInput(input: string) {
  return input
    .trim()
    .split("\n")
    .map((line) => line.split(""));
}

function countSquares(map: Array<Array<string>>, start: Coordinates) {
  let count = 0;
  for (
    let offset = 1;
    start.x + offset < map.length && start.y + offset < map[0].length;
    offset++
  ) {
    if (
      map[start.x + offset][start.y] === "#" &&
      map[start.x][start.y + offset] === "#" &&
      map[start.x + offset][start.y + offset] === "#"
    ) {
      count++;
    }
  }
  return count;
}

function countRotatedSquares(map: Array<Array<string>>, start: Coordinates) {
  let count = 0;
  for (let offsetX = 0; start.x + offsetX < map.length; offsetX++) {
    for (let offsetY = 1; start.y + offsetY < map[0].length; offsetY++) {
      const B = { x: start.x + offsetX, y: start.y + offsetY };
      if (
        B.x < 0 ||
        B.x >= map.length ||
        B.y < 0 ||
        B.y >= map[0].length ||
        map[B.x][B.y] !== "#"
      )
        continue;
      const C = { x: B.x + offsetY, y: B.y - offsetX };
      if (
        C.x < 0 ||
        C.x >= map.length ||
        C.y < 0 ||
        C.y >= map[0].length ||
        map[C.x][C.y] !== "#"
      )
        continue;
      const D = { x: C.x - offsetX, y: C.y - offsetY };
      if (
        D.x < 0 ||
        D.x >= map.length ||
        D.y < 0 ||
        D.y >= map[0].length ||
        map[D.x][D.y] !== "#"
      )
        continue;

      count++;
    }
  }
  return count;
}

function part1(input: ReturnType<typeof parseInput>) {
  return input.reduce(
    (acc, row, i) =>
      acc +
      row.reduce((acc, spot, j) => {
        if (spot !== "#") return acc;
        return acc + countSquares(input, { x: i, y: j });
      }, 0),
    0,
  );
}

function part2(input: ReturnType<typeof parseInput>) {
  return input.reduce(
    (acc, row, i) =>
      acc +
      row.reduce((acc, spot, j) => {
        if (spot !== "#") return acc;
        return acc + countRotatedSquares(input, { x: i, y: j });
      }, 0),
    0,
  );
}

console.log(part1(parseInput(input)));
console.log(part2(parseInput(input)));
