import path from "path";
import { readInput } from "../utils/data";

function findTotalDistance(input: string) {}

const INPUT_PATH = path.join(__dirname, "input.txt");
const inputData = await readInput(INPUT_PATH);
const answer = findTotalDistance(inputData);
console.log("Answer is here", answer);
