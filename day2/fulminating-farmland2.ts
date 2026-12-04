import path from "path";
import { readInput } from "../utils/data";

function rearrangeForLongestDistance(input: string) {
  const order = "rvbgyo";
  const N = input.length;
  let sequence = "";
  const hashMap = new Map<string, number>();
  for (const char of input) {
    if (!hashMap.has(char)) {
      hashMap.set(char, 0);
    }

    const count = hashMap.get(char)!;
    hashMap.set(char, count + 1);
  }

  for (const o of order) {
    const count = hashMap.get(o) || 0;
    let subword = o.repeat(count);
    sequence += subword;
  }

  console.log("rearranged sequence: ", sequence);

  return sequence;
}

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

    answer += offset - lastOffSet;
    lastOffSet = offset;
    // offset = 0;
    pos += 1;
  }

  return answer;
}

const INPUT_PATH = path.join(__dirname, "input.txt");
const inputData = await readInput(INPUT_PATH);
const answer = findTotalDistance(rearrangeForLongestDistance(inputData));
console.log("Answer is here", answer);
