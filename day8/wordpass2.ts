import path from "path";
import { convertInputToList, readInput } from "../utils/data";

/**
  abcde

  step = 0 abcde

  step = 1 abcdea {1} {6}

  step = 2 abcdeacb {2,3} {7,8}

  step = 3 abcdeacbedc {3,4,5} {9,10,11}


  step = k total number of chars to generate

  seed_length + (k * (k+1) / 2)

  at what step what chars are needed

 */
function getLength(seedLength: number, step: number) {
  return seedLength + (step * (step + 1)) / 2;
}

function findStep(position: number, seedLength: number) {
  let low = 1;
  let high = 1;
  while (getLength(seedLength, high) < position) {
    high *= 2;
  }

  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    const len = getLength(seedLength, mid);
    if (len >= position) {
      high = mid;
    } else {
      low = mid + 1;
    }
  }

  return low;
}

function generatePassword(rows: string[]) {
  const [seedRaw, passwordStartRaw, passwordLengthRaw] = rows;
  const seed = seedRaw.split("Seed:")[1].trim();
  const passwordStart = Number(
    passwordStartRaw.split("Password start:")[1].trim()
  );

  const passwordLength = Number(
    passwordLengthRaw.split("Password length:")[1].trim()
  );

  const requiredLength = passwordStart + passwordLength + 1;

  let password = seed;
  let N = password.length;
  let step = 1;

  while (N < requiredLength) {
    const letters = password
      .substring(step - 1, step - 1 + step)
      .split("")
      .reverse()
      .join("");

    password += letters;
    N = password.length;
    step += 1;
  }

  return password.substring(
    passwordStart - 1,
    passwordStart - 1 + passwordLength
  );
}

const INPUT_PATH = path.join(__dirname, "input.txt");
const inputData = convertInputToList(await readInput(INPUT_PATH));
const answer = generatePassword(inputData);
console.log("Answer is here", answer);

console.log("Step will be found at", findStep(14, 5));

// abcde

// abcdea
// abcdeacb
// abcdeacbedc
// abcdeacbedccaed
