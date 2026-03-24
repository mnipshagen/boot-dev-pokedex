import { CLICommand, State } from "../types/repl.js";

export async function commandExplore(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide a location name.");
    return;
  }
  let location = args[0];
  try {
    const locationData = await state.pokeAPI.api.fetchLocation(location);
    console.log(
      `Exploring ${locationData.name}...
  Found Pokemon:
- ${locationData.pokemon_encounters.map((encounter) => encounter.pokemon.name).join("\n- ")}`,
    );
  } catch (e) {
    console.log("Failed to fetch location. Check your spelling and try again.");
    return;
  }
}

export const exploreCommand: CLICommand = {
  name: "explore",
  description: "Explores a map location",
  callback: commandExplore,
};
