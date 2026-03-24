import { CLICommand, State } from "../types/repl.js";

const STAT_MAP: Record<string, string> = {
  hp: " HP",
  attack: "Atk",
  defense: "Def",
  "special-attack": "SpA",
  "special-defense": "SpD",
  speed: "Spe",
};

export async function commandInspect(
  state: State,
  ...args: string[]
): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a pokemon name to inspect.");
    return;
  }
  const pokemonName = args[0];
  const pokemon = state.pokedex[pokemonName];
  if (!pokemon) {
    console.log(`you have not yet caught ${pokemonName}.`);
    return;
  }
  console.log(
    `Name: ${pokemon.name}
Type: ${pokemon.types
      .map((t) => t.type.name)
      .join(" | ")
      .padEnd(30)
      .slice(-30)}Height: ${pokemon.height / 10} m
Abilities: ${"".padEnd(25)}Weight: ${pokemon.weight / 10} kg
      ${pokemon.abilities.map((a) => a.ability.name).join(" | ")}
Stats:
     ${pokemon.stats.map((s) => STAT_MAP[s.stat.name]).join(" | ")}
     ${pokemon.stats.map((s) => s.base_stat.toString().padStart(3).slice(-3)).join(" | ")}
`,
  );
}

export const inspectCommand: CLICommand = {
  name: "inspect",
  description: "Displays information about a caught pokemon",
  callback: commandInspect,
};
