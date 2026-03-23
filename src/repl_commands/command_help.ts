import { CLICommand } from "../types/cli.js";

export function commandHelp(commands: Record<string, CLICommand>) {
  console.log(
    `Welcome to the Pokedex!
Usage:
`,
  );

  for (const [name, command] of Object.entries(commands)) {
    console.log(`${name}: ${command.description}`);
  }
}

export const helpCommand: CLICommand = {
  name: "help",
  description: "Displays a help message",
  callback: commandHelp,
};
