import { State } from "./types/repl.js";

export function cleanInput(input: string): string[] {
  input = input.trim();
  const isEmpty = input.length === 0;
  if (isEmpty) return [];
  return input.split(/\s+/).map((word) => word.trim().toLowerCase());
}

export function startREPL(state: State) {
  const rl = state.readline;
  const commands = state.commands;

  rl.on("line", async (input) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const command = words[0];
    let args: string[] = [];
    if (words.length > 1) {
      args = words.slice(1);
    }
    if (commands[command]) {
      try {
        await commands[command].callback(state, ...args);
      } catch (e) {
        console.error(e);
      }
    } else {
      console.log(`Unknown command: ${command}`);
    }

    rl.prompt();
  });

  state.readline.prompt();
}
