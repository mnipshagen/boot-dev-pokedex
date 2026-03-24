import { Pokemon } from "src/types/pokeapi.js";
import { CLICommand, State } from "../types/repl.js";

const MIN_EXP_SCALE = 36;
const MAX_EXP_SCALE = 608;
const MAX_CATCH_CHANCE = 0.98;

export async function commandCatch(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide a pokemon name to catch.");
    return;
  }
  let pokemonName = args[0];
  let pokemonData: Pokemon;
  try {
    pokemonData = await state.pokeAPI.api.fetchPokemon(pokemonName);
  } catch (e) {
    console.log("Failed to fetch location. Check your spelling and try again.");
    return;
  }
  console.log(`Throwing a Pokeball at ${pokemonData.name}...`);
  const adjustedExp = pokemonData.base_experience - MIN_EXP_SCALE;
  const expRatio = adjustedExp / (MAX_EXP_SCALE - MIN_EXP_SCALE);
  const catchCoeff = (1 - expRatio) * MAX_CATCH_CHANCE;
  const catchChance = catchSigmoid(catchCoeff);
  const rnd = Math.random();
  if (rnd < catchChance) {
    console.log(`${pokemonData.name} was caught!`);
    console.log("You can now inspect it with the `inspect` command.");
    state.pokedex[pokemonData.name] = pokemonData;
  } else {
    console.log(`${pokemonData.name} escaped!`);
  }
}

function catchSigmoid(x: number): number {
  return 1 / (1 + Math.exp(-5 * (x - 0.3)));
}

export const catchCommand: CLICommand = {
  name: "catch",
  description: "Attempts to catch a Pokemon",
  callback: commandCatch,
};
