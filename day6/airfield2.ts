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
  });

  for (const node of graph.keys()) {
    const dL = distancesLeft.get(node)!;
    const dR = distancesRight.get(node)!;

    const col = (dL - dR + N - 1) / 2;
    const row = dL - col;
    grid[row][col] = node;
  }

  console.table(grid);

  // now we need to fill rest of the nodes as well
  // one idea is that we iterate in distance map and we know that distance is in range of 0 to rest[0][0] which is maximum as that is bottom right node
  // so we can go through this range and find nodes by distance and then place them either in the right side or down this is for the corner node
  // for some nodes we might have 3 edges
  // need to think on how to arrange it
}

const INPUT_PATH = path.join(__dirname, "input.txt");
const inputData = convertInputToList(await readInput(INPUT_PATH));
const answer = findPosition(inputData);
console.log("Answer is here", answer);
