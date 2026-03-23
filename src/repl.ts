import { createInterface } from "readline";
import { getCommands } from "./repl_commands/repl_commands.js";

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

  const commands = getCommands();

  rl.on("line", (input) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const command = words[0];
    if (commands[command]) {
      commands[command].callback(commands);
    } else {
      console.log(`Unknown command: ${command}`);
    }

    rl.prompt();
  });

  rl.prompt();
}
