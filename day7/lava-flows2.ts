import path from "path";
import { convertInputToList, readInput } from "../utils/data";

type Equation = { terms: Map<string, number>; x: number; y: number };

function addTerm(row: Equation, name: string, amount: number) {
  const total = (row.terms.get(name) ?? 0) + amount;
  if (total === 0) row.terms.delete(name);
  else row.terms.set(name, total);
}

function parseCoordinates(coordinates: string) {
  const [x, y] = coordinates.trim().split(",").map(Number);
  return { x, y };
}

function buildGraph(rows: string[]): Equation[] {
  return rows.filter((row) => row.trim()).map(parseInstruction);
}

function parseInstruction(line: string): Equation {
  const [name, , rule, ...args] = line.trim().split(/\s+/);
  const row: Equation = { terms: new Map(), x: 0, y: 0 };
  if (rule === "between") {
    // 2M - A - B = (0, 0)
    addTerm(row, name, 2);
    addTerm(row, args[0], -1);
    addTerm(row, args[2], -1);
  } else {
    // P = (x, y) or P - Q = (dx, dy)
    addTerm(row, name, 1);
    const point = parseCoordinates(rule === "at" ? args[0] : rule);
    row.x = point.x;
    row.y = point.y;
    if (rule !== "at") addTerm(row, args[1], -1);
  }
  return row;
}

function findNodePosition(graph: Equation[], target: string) {
  // Each query modifies its own copy so we can solve both parts.
  const rows = new Set(
    graph.map((row) => ({
      ...row,
      terms: new Map(row.terms)
    }))
  );
  const names = new Set<string>();
  for (const row of rows) {
    for (const name of row.terms.keys()) names.add(name);
  }
  names.delete(target);

  for (const name of names) {
    // Choose a short equation containing this name.
    let pivot: Equation | undefined;
    for (const row of rows) {
      if (!row.terms.has(name)) continue;
      if (!pivot || row.terms.size < pivot.terms.size) pivot = row;
    }
    if (!pivot) continue;
    rows.delete(pivot);

    // Subtract a multiple of the chosen equation so the name cancels.
    for (const row of rows) {
      const coefficient = row.terms.get(name);
      if (coefficient === undefined) continue;
      const factor = coefficient / pivot.terms.get(name)!;
      for (const [variable, value] of pivot.terms) {
        addTerm(row, variable, -factor * value);
      }
      row.x -= factor * pivot.x;
      row.y -= factor * pivot.y;
    }
  }

  for (const row of rows) {
    const coefficient = row.terms.get(target);
    if (coefficient !== undefined) {
      return { x: row.x / coefficient, y: row.y / coefficient };
    }
  }
  throw new Error("No unique position for " + target);
}

const INPUT_PATH = path.join(__dirname, "input.txt");
const inputData = convertInputToList(await readInput(INPUT_PATH));
const graph = buildGraph(inputData);

const { x, y } = findNodePosition(graph, "X");
console.log("X", [x, y].join(","));
