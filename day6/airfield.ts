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

function findMiddle(rows: string[]) {
  const graph = buildGraph(rows);
  const nodes = boundaryNodes(graph);

  const distances = new Map<string, number[]>();
  for (const n of nodes) {
    const distanceMap = bfs(graph, n);
    for (const [key, value] of distanceMap) {
      if (!distances.has(key)) {
        distances.set(key, []);
      }

      const values = distances.get(key)!;
      distances.set(key, [...values, value]);
    }
  }

  let answerNode = null;
  for (const [key, value] of distances) {
    const isDistanceSame = value.every((v) => v == value[0]);
    if (isDistanceSame) {
      answerNode = key;
      break;
    }
  }

  return answerNode!;
}

const INPUT_PATH = path.join(__dirname, "input.txt");
const inputData = convertInputToList(await readInput(INPUT_PATH));
const answer = findMiddle(inputData);
console.log("Answer is here", answer);
