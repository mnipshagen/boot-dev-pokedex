import { CLICommand, State } from "../types/repl.js";

export async function commandHelp(state: State) {
  console.log(
    `Welcome to the Pokedex!
Usage:
`,
  );

  for (const [name, command] of Object.entries(state.commands)) {
    console.log(`${name}: ${command.description}`);
  }
}

export const helpCommand: CLICommand = {
  name: "help",
  description: "Displays a help message",
  callback: commandHelp,
};
