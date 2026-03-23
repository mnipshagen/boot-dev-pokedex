import { CLICommand } from "../types/cli.js";

export function commandExit(_commands: Record<string, CLICommand>) {
  console.log("Closing the Pokedex... Goodbye!");
  process.exit(0);
}

export const exitCommand: CLICommand = {
  name: "exit",
  description: "Exit the Pokedex",
  callback: commandExit,
};
