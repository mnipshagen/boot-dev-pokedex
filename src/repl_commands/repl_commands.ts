import { exitCommand } from "./command_exit.js";
import { helpCommand } from "./command_help.js";
import { CLICommand } from "../types/cli.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: exitCommand,
    help: helpCommand,
  };
}
