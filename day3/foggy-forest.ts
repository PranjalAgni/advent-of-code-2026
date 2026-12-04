import path from "path";
import { convertInputToList, readInput } from "../utils/data";

function canSquareBeMade(
  treeList: number[][],
  row: number,
  a: number,
  b: number
) {
  const rows = treeList.length;
  let answer = 0;

  const targetRow = row + (b - a);
  if (targetRow >= rows) return false;
  const line = treeList[targetRow];
  let found = 0;
  for (const l of line) {
    if (l === a || l === b) {
      found += 1;
    }
  }

  if (found === 2) {
    answer += 1;
  }

  return answer;
}

function countSquares(matrix: string[]) {
  console.log(matrix);
  const rows = matrix.length;
  const cols = matrix[0].length;

  const treeList: number[][] = [];
  for (const line of matrix) {
    const s = [];
    for (let idx = 0; idx < cols; idx++) {
      if (line[idx] === "#") {
        s.push(idx);
      }
    }

    treeList.push(s);
  }

  console.log(treeList);

  let row = 0;
  let answer = 0;

  for (const trees of treeList) {
    const N = trees.length;

    for (let idx = 0; idx < N; idx++) {
      for (let jdx = idx + 1; jdx < N; jdx++) {
        const isSquare = canSquareBeMade(
          treeList,
          row,
          treeList[row][idx],
          treeList[row][jdx]
        );
        if (isSquare) {
          answer += 1;
        }
      }
    }

    row += 1;
  }

  return answer;
}

const INPUT_PATH = path.join(__dirname, "input.txt");
const inputData = convertInputToList(await readInput(INPUT_PATH));
const answer = countSquares(inputData);
console.log("Answer is here", answer);
