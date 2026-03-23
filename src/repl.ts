import { createInterface } from "readline";

export function cleanInput(input: string): string[] {
  input = input.trim();
  const isEmpty = input.length === 0;
  if (isEmpty) return [];
  return input.split(/\s+/).map((word) => word.trim().toLowerCase());
}

export function startREPL() {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  rl.on("line", (input) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      rl.prompt();
      return;
    }
    console.log(`Your command was: ${words[0]}`);
    rl.prompt();
  });

  rl.prompt();
}
