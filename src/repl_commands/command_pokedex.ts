import { CLICommand, State } from "../types/repl.js";

export async function commandPokedex(
  state: State,
  ...args: string[]
): Promise<void> {
  const dex = state.pokedex;
  if (Object.keys(dex).length === 0) {
    console.log("You have no pokemon in your pokedex.");
    return;
  }
  console.log("Your Pokedex:");
  for (const [name, pokemon] of Object.entries(dex)) {
    console.log(`- ${name}`);
  }
}

export const pokedexCommand: CLICommand = {
  name: "pokedex",
  description: "Lists all caught pokemon",
  callback: commandPokedex,
};
