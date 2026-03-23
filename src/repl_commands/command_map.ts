import { ShallowLocations } from "src/types/pokeapi.js";
import { CLICommand, State } from "../types/repl.js";

export async function commandMap(state: State) {
  let nextLocationsURL = state.pokeAPI.nextLocationsURL;
  let locations: ShallowLocations;

  if (nextLocationsURL === undefined) {
    locations = await state.pokeAPI.api.fetchLocations();
  } else if (nextLocationsURL) {
    locations = await state.pokeAPI.api.fetchLocations(nextLocationsURL);
  } else {
    console.log("No more locations to display.");
    return;
  }

  state.pokeAPI.nextLocationsURL = locations.next;
  state.pokeAPI.prevLocationsURL = locations.previous;
  for (const location of locations.results) {
    console.log(location.name);
  }
}

export const mapCommand: CLICommand = {
  name: "map",
  description: "Displays map locations",
  callback: commandMap,
};
