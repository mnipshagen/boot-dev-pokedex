import { exitCommand } from "./command_exit.js";
import { helpCommand } from "./command_help.js";
import { CLICommand } from "../types/repl.js";
import { mapCommand } from "./command_map.js";
import { mapbCommand } from "./command_mapb.js";
import { exploreCommand } from "./command_explore.js";
import { catchCommand } from "./command_catch.js";
import { inspectCommand } from "./command_inspect.js";
import { pokedexCommand } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: exitCommand,
    help: helpCommand,
    map: mapCommand,
    mapb: mapbCommand,
    explore: exploreCommand,
    catch: catchCommand,
    inspect: inspectCommand,
    pokedex: pokedexCommand,
  };
}
