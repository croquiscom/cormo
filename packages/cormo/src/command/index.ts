const commands: Record<string, () => Promise<{ default: new (argv: string[]) => { run(): unknown } }>> = {
  'check-schemas': () => import('./check-schemas.js'),
  version: () => import('./version.js'),
};

/**
 * Supports command line interface
 * @static
 */
class Command {
  /**
   * Runs a command
   */
  public static async run(argv: string[]) {
    const command = argv[2];
    if (!command) {
      console.log('Usage: cormo <command>');
      return;
    }
    const load = Object.hasOwn(commands, command) ? commands[command] : undefined;
    if (!load) {
      console.log(`Cannot find a CORMO command ${command}`);
      return;
    }
    const CommandClass = (await load()).default;
    const runner = new CommandClass(argv.slice(3));
    return await runner.run();
  }
}

export { Command };
