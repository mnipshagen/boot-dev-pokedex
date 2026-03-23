import { LocationArea, ShallowLocations } from "./types/pokeapi.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    if (!pageURL) {
      pageURL = `${PokeAPI.baseURL}/location-area/`;
    }

    const response = await fetch(pageURL);
    return await response.json();
  }

  async fetchLocation(locationName: string): Promise<LocationArea> {
    const pageURL = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const response = await fetch(pageURL);
    return await response.json();
  }
}
