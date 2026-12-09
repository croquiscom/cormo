import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import yargs from 'yargs';
export default class CommandCheckSchemas {
    constructor(argv) {
        const args = yargs()
            .option('r', {
            array: true,
            description: 'preload the given module',
            string: true,
        })
            .alias('r', 'require')
            .help('help')
            .alias('h', 'help')
            .parseSync(argv);
        this.modules_to_load = args.require ?? [];
    }
    async run() {
        let has_changes = false;
        for (const module_to_load of this.modules_to_load) {
            let loaded;
            try {
                loaded = await import(pathToFileURL(resolveModule(module_to_load)).href);
            }
            catch (error) {
                console.log(error.toString());
                continue;
            }
            try {
                for (const obj in loaded) {
                    if (typeof loaded[obj]?.getSchemaChanges === 'function') {
                        const changes = await loaded[obj].getSchemaChanges();
                        if (Array.isArray(changes)) {
                            for (const change of changes) {
                                if (!change.ignorable) {
                                    has_changes = true;
                                }
                                console.log(`${change.message}${change.ignorable ? ' (ignorable)' : ''}`);
                            }
                        }
                    }
                }
            }
            catch (error) {
                console.log(error.toString());
            }
        }
        if (has_changes) {
            process.exit(1);
        }
        else {
            process.exit(0);
        }
    }
}
/**
 * Resolves a module like require() did: a path relative to the current directory
 * (extensions and index files are tried), or else a package in node_modules
 */
function resolveModule(module_to_load) {
    const require = createRequire(path.join(process.cwd(), 'noop.js'));
    try {
        return require.resolve(path.resolve(process.cwd(), module_to_load));
    }
    catch (error) {
        if (error.code !== 'MODULE_NOT_FOUND') {
            throw error;
        }
        return require.resolve(module_to_load);
    }
}
