import { LocationArea, Pokemon, ShallowLocations } from "./types/pokeapi.js";
import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor() {
    this.#cache = new Cache(60000);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    if (!pageURL) {
      pageURL = `${PokeAPI.baseURL}/location-area/`;
    }

    if (this.#cache.get<ShallowLocations>(pageURL)) {
      return this.#cache.get<ShallowLocations>(pageURL)!;
    }

    const response = await fetch(pageURL);
    const data = await response.json();
    this.#cache.add<ShallowLocations>(pageURL, data);
    return data;
  }

  async fetchLocation(locationName: string): Promise<LocationArea> {
    const pageURL = `${PokeAPI.baseURL}/location-area/${locationName.toLowerCase()}`;

    if (this.#cache.get<LocationArea>(pageURL)) {
      return this.#cache.get<LocationArea>(pageURL)!;
    }

    const response = await fetch(pageURL);
    try {
      const data = await response.json();
      this.#cache.add<LocationArea>(pageURL, data);
      return data;
    } catch (e) {
      throw new Error(`Failed to fetch location ${locationName}`);
    }
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const pageURL = `${PokeAPI.baseURL}/pokemon/${pokemonName.toLowerCase()}`;

    if (this.#cache.get<Pokemon>(pageURL)) {
      return this.#cache.get<Pokemon>(pageURL)!;
    }

    const response = await fetch(pageURL);
    try {
      const data = await response.json();
      this.#cache.add<Pokemon>(pageURL, data);
      return data;
    } catch (e) {
      throw new Error(`Failed to fetch pokemon ${pokemonName}`);
    }
  }
}
