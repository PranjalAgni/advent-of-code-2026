import path from "path";
import { convertInputToList, readInput } from "../utils/data";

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
