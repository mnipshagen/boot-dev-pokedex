import { type Interface } from "readline";
import { PokeAPI } from "src/pokeapi.js";
import { Cache } from "src/pokecache.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => Promise<void>;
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
};
