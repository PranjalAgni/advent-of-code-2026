import path from "path";
import { convertInputToList, readInput } from "../utils/data";

function firstLeastFrequent(nums: string[]) {
  const hashMap = new Map<number, number>();
  nums.forEach((num) => {
    const elt = Number(num);

    if (!hashMap.has(elt)) {
      hashMap.set(elt, 0);
    }

    const freq = hashMap.get(elt)!;
    hashMap.set(elt, freq + 1);
  });

  const eltFreqList: number[][] = [];
  hashMap.forEach((value, key) => {
    eltFreqList.push([value, key]);
  });

  const sortedElementToFreqList = eltFreqList.sort(
    (a: number[], b: number[]) => {
      return a[0] - b[0];
    }
  );

  const [first, second, third] = sortedElementToFreqList;
  return first[1] * second[1] * third[1];
}

const INPUT_PATH = path.join(__dirname, "input.txt");
const inputData = convertInputToList(await readInput(INPUT_PATH));
const answer = firstLeastFrequent(inputData);
console.log("Answer is here", answer);
