import fs from 'node:fs';
export default class CommandVersion {
    run() {
        // src/command or lib/command
        const pkg = JSON.parse(fs.readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
        console.log(`CORMO version ${pkg.version}, cwd=${process.cwd()}`);
    }
}
