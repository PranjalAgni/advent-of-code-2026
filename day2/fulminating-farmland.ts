import path from "path";
import { readInput } from "../utils/data";

function findTotalDistance(input: string) {
  const sequence = "roygbv";
  const N = input.length;
  let pos = 0;
  let answer = 0;
  let offset = 0;
  let lastOffSet = 0;

  while (pos < N) {
    let target = input.at(pos);
    let startMatching = true;
    while (sequence[offset % 6] !== target || startMatching) {
      offset += 1;
      startMatching = false;
    }

    console.log("First offset found at: ", offset);

    answer += offset - lastOffSet;
    lastOffSet = offset;
    // offset = 0;
    pos += 1;
  }

  return answer;
}

const INPUT_PATH = path.join(__dirname, "input.txt");
const inputData = await readInput(INPUT_PATH);
const answer = findTotalDistance(inputData);
console.log("Answer is here", answer);
