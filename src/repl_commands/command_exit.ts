import { CLICommand, State } from "../types/repl.js";

export async function commandExit(state: State) {
  console.log("Closing the Pokedex... Goodbye!");
  state.readline.close();
  process.exit(0);
}

export const exitCommand: CLICommand = {
  name: "exit",
  description: "Exit the Pokedex",
  callback: commandExit,
};
