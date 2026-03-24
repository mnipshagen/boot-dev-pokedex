export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Stub[];
};

export type LocationArea = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: EncounterMethodRate[];
  location: Stub;
  names: Name[];
  pokemon_encounters: PokemonEncounter[];
};

export type EncounterMethodRate = {
  encounter_method: Stub;
  version_details: VersionDetail[];
};

export type Stub = {
  name: string;
  url: string;
};

export type VersionDetail = {
  rate: number;
  version: Stub;
};

export type Name = {
  name: string;
  language: Stub;
};

export type PokemonEncounter = {
  pokemon: Pokemon;
  version_details: VersionEncounterDetail[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  abilities: Ability[];
  forms: {
    name: string;
    url: string;
  }[];
  game_indices: {
    game_index: number;
    version: Stub;
  }[];
  held_items: {
    item: Stub;
    version_details: {
      rarity: number;
      version: Stub;
    }[];
  }[];
  location_area_encounters: string;
  moves: {
    move: Stub;
    version_group_details: {
      level_learned_at: number;
      move_learn_method: Stub;
      version_group: Stub;
      order: number;
    }[];
  }[];
  species: Stub;
  sprites: Sprites;
  cries: {
    latest: string;
    legacy: string;
  };
  stats: Stat[];
  types: {
    type: Stub;
    slot: number;
  }[];
};

type Ability = {
  is_hidden: boolean;
  slot: number;
  ability: Stub;
};

type Stat = {
  stat: Stub;
  base_stat: number;
  effort: number;
};

type Sprites = {
  front_default: string;
  front_shiny: string;
  front_female: string;
  front_shiny_female: string;
  back_default: string;
  back_shiny: string;
  back_female: string;
  back_shiny_female: string;
};

export type VersionEncounterDetail = {
  version: Stub;
  max_chance: number;
  encounter_details: EncounterDetail[];
};

export type EncounterDetail = {
  min_level: number;
  max_level: number;
  condition_values: any[];
  chance: number;
  method: Stub;
};
