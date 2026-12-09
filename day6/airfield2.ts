import path from "path";
import { convertInputToList, readInput } from "../utils/data";

function connectNodes(
  graph: Map<string, string[]>,
  sourceNode: string,
  targetNodes: string[]
) {
  if (!graph.has(sourceNode)) {
    graph.set(sourceNode, []);
  }

  const edges = graph.get(sourceNode)!;
  graph.set(sourceNode, [...edges, ...targetNodes]);
}

function buildGraph(rows: string[]) {
  const graph = new Map<string, string[]>();
  for (const row of rows) {
    const [sourceNode, targetNodes] = row.split("-");
    const targetNodesList = targetNodes.split(",");
    connectNodes(graph, sourceNode, targetNodesList);
    for (const t of targetNodesList) {
      connectNodes(graph, t, [sourceNode]);
    }
  }

  return graph;
}

function boundaryNodes(graph: Map<string, string[]>) {
  const nodes = [];
  for (const [key, value] of graph) {
    if (value.length == 2) {
      nodes.push(key);
    }
  }

  return nodes;
}

function bfs(graph: Map<string, string[]>, source: string) {
  console.log("Going to bfs on node = ", source);
  const distanceMap = new Map<string, number>();
  const queue = [source];
  distanceMap.set(source, 0);
  let head = 0;
  while (head < queue.length) {
    const current = queue[head];
    const neighbours = graph.get(current)!;
    const distance = distanceMap.get(current)!;
    for (const n of neighbours) {
      if (!distanceMap.has(n)) {
        distanceMap.set(n, distance + 1);
        queue.push(n);
      }
    }

    head += 1;
  }

  return distanceMap;
}

function flipGrid(grid: string[][]) {
  const N = grid.length;
  const flippedGrid = Array.from({ length: N }, () => {
    return Array.from({ length: N });
  });

  let newRow = 0;
  for (let row = N - 1; row >= 0; row--) {
    let ncol = 0;
    for (let col = 0; col < N; col++) {
      flippedGrid[newRow][ncol] = grid[row][col];
      ncol += 1;
    }
    newRow += 1;
  }

  return flippedGrid as string[][];
}

function rotateGrid(grid: string[][]) {
  const N = grid.length;
  const rotatedGrid = Array.from({ length: N }, () => {
    return Array.from({ length: N });
  });

  let newRow = 0;
  for (let col = 0; col < N; col++) {
    let ncol = 0;
    for (let row = N - 1; row >= 0; row--) {
      rotatedGrid[newRow][ncol] = grid[row][col];
      ncol += 1;
    }
    newRow += 1;
  }

  return rotatedGrid as string[][];
}

function generateOrientations(grid: string[][]): string[][][] {
  const N = grid.length;
  const orientations = Array.from({ length: 8 }, () => {
    return Array.from({ length: N }, () => {
      return Array.from({ length: N });
    });
  }) as string[][][];

  orientations[0] = grid;

  let g = grid;
  for (let rotate = 1; rotate <= 3; rotate++) {
    const newGrid = rotateGrid(g);
    orientations[rotate] = newGrid;
    g = newGrid;
  }

  const fg = flipGrid(grid);
  orientations[4] = fg;
  g = fg;
  for (let rotate = 5; rotate <= 7; rotate++) {
    const newGrid = rotateGrid(g);
    orientations[rotate] = newGrid;
    g = newGrid;
  }

  return orientations;
}

function getCordinates(grid: string[][], target: string) {
  const N = grid.length;
  for (let row = 0; row < N; row++) {
    for (let col = 0; col < N; col++) {
      if (grid[row][col] === target) {
        return { x: row, y: col };
      }
    }
  }

  throw new Error("Not able to find the corrdinate for target");
}

function findPosition(rows: string[]) {
  const graph = buildGraph(rows);
  const nodes = boundaryNodes(graph);

  // lets consider x is the top left cornet node
  const x = nodes[0];

  // now we can do bfs from here and check rest of the nodes what is the distance
  const distancesLeft = bfs(graph, x);
  let pos = 1;
  const rest = [];
  while (pos < nodes.length) {
    rest.push([nodes[pos], distancesLeft.get(nodes[pos])!]);
    pos += 1;
  }

  rest.sort((a, b) => +b[1] - +a[1]);

  const distancesRight = bfs(graph, String(rest[1][0]));
  const N = Math.sqrt(graph.size);

  // create a grid of N * N
  const grid = Array.from({ length: N }, () => {
    return Array.from({ length: N });
  }) as string[][];

  for (const node of graph.keys()) {
    const dL = distancesLeft.get(node)!;
    const dR = distancesRight.get(node)!;

    const col = (dL - dR + N - 1) / 2;
    const row = dL - col;
    grid[row][col] = node;
  }

  const orientations = generateOrientations(grid);

  const light1 = [47, 30];
  const light2 = [29, 59];
  const light3 = [56, 35];
  // now we need to fill rest of the nodes as well
  // one idea is that we iterate in distance map and we know that distance is in range of 0 to rest[0][0] which is maximum as that is bottom right node
  // so we can go through this range and find nodes by distance and then place them either in the right side or down this is for the corner node
  // for some nodes we might have 3 edges
  // need to think on how to arrange it

  let correctOrientation = null;
  let answerOffset = null;
  for (const orientation of orientations) {
    const p1 = getCordinates(orientation, "1");
    const p2 = getCordinates(orientation, "2");
    const p3 = getCordinates(orientation, "3");

    const offset1 = [Math.abs(p1.x - light1[0]), Math.abs(p1.y - light1[1])];
    const offset2 = [Math.abs(p2.x - light2[0]), Math.abs(p2.y - light2[1])];
    const offset3 = [Math.abs(p3.x - light3[0]), Math.abs(p3.y - light3[1])];

    if (
      offset1[0] === offset2[0] &&
      offset1[1] === offset2[1] &&
      offset1[0] === offset3[0] &&
      offset1[1] === offset3[1]
    ) {
      // this is the orientation which is correct
      correctOrientation = orientation;
      answerOffset = offset1;
      break;
    }
  }

  if (correctOrientation && answerOffset) {
    const answerGrid = correctOrientation;
    const p = getCordinates(answerGrid, "2026");
    return [p.x + answerOffset[0], p.y + answerOffset[1]];
  }
}

const INPUT_PATH = path.join(__dirname, "input.txt");
const inputData = convertInputToList(await readInput(INPUT_PATH));
const answer = findPosition(inputData);
console.log("Answer is here", answer);
