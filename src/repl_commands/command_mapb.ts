import { ShallowLocations } from "src/types/pokeapi.js";
import { CLICommand, State } from "../types/repl.js";

export async function commandMapb(state: State) {
  let prevLocationsURL = state.pokeAPI.prevLocationsURL;
  let locations: ShallowLocations;

  if (prevLocationsURL) {
    locations = await state.pokeAPI.api.fetchLocations();
  } else {
    console.log("you're on the first page");
    return;
  }

  state.pokeAPI.nextLocationsURL = locations.next;
  state.pokeAPI.prevLocationsURL = locations.previous;
  for (const location of locations.results) {
    console.log(location.name);
  }
}

export const mapbCommand: CLICommand = {
  name: "mapb",
  description: "Displays the previous map locations",
  callback: commandMapb,
};
