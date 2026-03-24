import { type Interface } from "readline";
import { PokeAPI } from "src/pokeapi.js";
import { Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type PokeAPIState = {
  api: PokeAPI;
  nextLocationsURL: string | null | undefined;
  prevLocationsURL: string | null | undefined;
};

export type State = {
  readline: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeAPIState;
  pokedex: Record<string, Pokemon>;
};
