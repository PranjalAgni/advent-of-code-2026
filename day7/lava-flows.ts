import path from "path";
import { convertInputToList, readInput } from "../utils/data";

/**
 * 
 * A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B
 */
type Node = {
  x: number | null;
  y: number | null;
  from: {
    x: number;
    y: number;
    node: string;
  } | null;
  between: string | null;
};

function parseCoordinates(coordinates: string) {
  const [x, y] = coordinates.trim().split(",").map(Number);
  return { x, y };
}

function buildGraph(rows: string[]) {
  const graph = new Map<string, Node>();
  for (const row of rows) {
    if (row.includes("at")) {
      const [first, second] = row.split("at");
      const [nodeRawVal] = first.split("is");
      const node = nodeRawVal.trim();
      const { x, y } = parseCoordinates(second);
      graph.set(node, { x, y, from: null, between: null });
    } else if (row.includes("from")) {
      const [first, second] = row.split("from");
      const [nodeRawVal, coordinatesRaw] = first.split("is");
      const node = nodeRawVal.trim();
      const { x, y } = parseCoordinates(coordinatesRaw);
      graph.set(node, {
        x: null,
        y: null,
        from: {
          x,
          y,
          node: second.trim()
        },
        between: null
      });
    } else if (row.includes("between")) {
      const [first, second] = row.split("between");
      const [start, end] = second.split("and").map((s) => s.trim());
      const [nodeRawVal] = first.split("is");
      const node = nodeRawVal.trim();
      graph.set(node, {
        x: null,
        y: null,
        from: null,
        between: `${start}-${end}`
      });
    } else {
      throw new Error("Cannot parse the rows");
    }
  }

  return graph;
}

function findNodePosition(
  graph: Map<string, Node>,
  target: string
): { x: number; y: number } {
  const value = graph.get(target)!;
  if (value.between) {
    const [node1, node2] = value.between.split("-");
    const node1Position = findNodePosition(graph, node1)!;
    const node2Position = findNodePosition(graph, node2)!;
    const midX = (node1Position.x! + node2Position.x!) / 2;
    const midY = (node1Position.y! + node2Position.y!) / 2;
    graph.set(target, { x: midX, y: midY, from: null, between: null });
    return { x: midX, y: midY };
  } else if (value.from) {
    const nodePosition = findNodePosition(graph, value.from.node);
    const newX = nodePosition.x + value.from.x;
    const newY = nodePosition.y + value.from.y;
    graph.set(target, { x: newX, y: newY, from: null, between: null });
    return { x: newX, y: newY };
  }

  return { x: value.x!, y: value.y! };
}

function findShovel(rows: string[]) {
  const graph = buildGraph(rows);
  for (const [key, value] of graph) {
    console.log(key);
    console.log(JSON.stringify(value, null, 2));
  }

  return findNodePosition(graph, "CGCSW");
}

const INPUT_PATH = path.join(__dirname, "input.txt");
const inputData = convertInputToList(await readInput(INPUT_PATH));
const answer = findShovel(inputData);
console.log("Answer is here", answer);
