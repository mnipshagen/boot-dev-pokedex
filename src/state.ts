import { createInterface } from "readline";
import { State } from "./types/repl.js";
import { getCommands } from "./repl_commands/all_commands.js";
import { PokeAPI } from "./pokeapi.js";

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const commands = getCommands();

  const state: State = {
    readline: rl,
    commands,
    pokeAPI: {
      api: new PokeAPI(),
      nextLocationsURL: undefined,
      prevLocationsURL: undefined,
    },
    pokedex: {},
  };

  return state;
}
