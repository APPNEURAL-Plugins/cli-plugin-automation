import { Command } from "commander";
import chalk from "chalk";

function handleError(error: any) {
  const msg = error instanceof Error ? error.message : String(error);
  console.error(chalk.red("[plugin-automation] " + msg));
}

export function registerCommands(cli: Command, _options: { prefix: string; plugin: string }) {
  cli
    .command("hello <name>")
    .description("Test command for plugin-automation")
    .action((name) => {
      try {
        console.log(chalk.green(`Hello, ${name} from plugin-automation!`));
      } catch (err) {
        handleError(err);
      }
    });
}
