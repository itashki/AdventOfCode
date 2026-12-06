#!/usr/bin/env bun
import input from "./input" with { type: "txt" };

function parseInput(input: string) {
  return input
    .trim()
    .split("\n")
    .map((line) => {
      const [sstart, sends] = line.split("-");
      const ends = sends.split(",").map(Number);
      const start = Number(sstart);
      return {
        start,
        ends,
      };
    });
}

function rebuildGrid(input: ReturnType<typeof parseInput>) {
  const untangled = new Map<number, Set<number>>();
  for (let i = 0; i < input.length; i++) {
    const newSet = input[i].ends.reduce(
      (set, end) => {
        set.add(end);
        return set;
      },
      untangled.getOrInsert(input[i].start, new Set<number>()),
    );

    input[i].ends.forEach((end) =>
      untangled.getOrInsert(end, new Set<number>()).add(input[i].start),
    );
  }
  const corners = [...untangled]
    .filter((n) => n[1].size === 2)
    .map((n) => n[0]);

  const topLeftCorner = corners[0];

  let queue = [
    ...[...untangled.get(topLeftCorner)!].map((n) => ({
      n,
      way: [topLeftCorner],
    })),
  ];

  const visited = new Set<number>([
    topLeftCorner,
    ...untangled.get(topLeftCorner)!,
  ]);
  let found: { n: number; way: number[] } | null = null;

  while (found === null) {
    const newQueue: typeof queue = [];

    queue.forEach((n) => {
      const ends = untangled.get(n.n)!;
      if (ends.size === 2) {
        found = n;
        return;
      }
      for (const end of ends) {
        if (!visited.has(end)) {
          visited.add(end);
          newQueue.push({
            n: end,
            way: [...n.way, n.n],
          });
        }
      }
    });

    queue = newQueue;
  }

  const topSide = [
    ...(found as { n: number; way: number[] }).way,
    (found as { n: number; way: number[] }).n,
  ];

  const width = topSide.length;
  const height = untangled.size / width;

  const grid = [topSide];

  grid.push([]);
  grid[1][0] = [...untangled.get(grid[0][0])!].find((x) => x !== grid[0][1])!;

  for (let j = 1; j < width; j++) {
    grid[1][j] = [...untangled.get(grid[0][j])!].find(
      (x) => x !== grid[0][j - 1] && x !== grid[0][j + 1],
    )!;
  }

  for (let i = 2; i < height; i++) {
    grid.push([]);
    grid[i][0] = [...untangled.get(grid[i - 1][0])!].find(
      (x) => x !== grid[i - 1][1] && x !== grid[i - 2][0],
    )!;
    for (let j = 1; j < width; j++) {
      grid[i][j] = [...untangled.get(grid[i - 1][j])!].find(
        (x) =>
          x !== grid[i - 1][j + 1] &&
          x !== grid[i - 1][j - 1] &&
          x !== grid[i - 2][j],
      )!;
    }
  }

  return grid;
}

function findOnGrid(grid: number[][], n: number) {
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      if (grid[i][j] === n) return [i, j];
    }
  }
  return [-1, -1];
}

function rotateClockwise([i, j]: number[], height: number, width: number) {
  return [j, height - i];
}

function rotateThree(gridIds: {
  id1: number[];
  id2: number[];
  id3: number[];
  height: number;
  width: number;
}) {
  gridIds.id1 = rotateClockwise(gridIds.id1, gridIds.height, gridIds.width);
  gridIds.id2 = rotateClockwise(gridIds.id2, gridIds.height, gridIds.width);
  gridIds.id3 = rotateClockwise(gridIds.id3, gridIds.height, gridIds.width);
  gridIds.height = gridIds.width;
  gridIds.width = gridIds.height;
}

function arrayOffset(arr1: number[], arr2: number[]) {
  return arr1.map((n, i) => n - arr2[i]);
}

function part1(input: ReturnType<typeof parseInput>) {
  const grid = rebuildGrid(input);
  return grid[Math.floor(grid.length / 2)][Math.floor(grid[0].length / 2)];
}

function part2(input: ReturnType<typeof parseInput>) {
  const id1 = [47, 30];
  const id2 = [29, 59];
  const id3 = [56, 35];

  const grid = rebuildGrid(input);

  const gridIdsFlip = {
    height: grid.length,
    width: grid[0].length,
    id1: findOnGrid(grid, 1).reverse(),
    id2: findOnGrid(grid, 2).reverse(),
    id3: findOnGrid(grid, 3).reverse(),
  };

  console.log(
    arrayOffset(gridIdsFlip.id1, id1),
    arrayOffset(gridIdsFlip.id2, id2),
    arrayOffset(gridIdsFlip.id3, id3),
  ); //-20 -26

  console.log(findOnGrid(grid, 2026)) // 26, 11 
  //46 37

}

console.log(part1(parseInput(input)));
console.log(part2(parseInput(input)));
