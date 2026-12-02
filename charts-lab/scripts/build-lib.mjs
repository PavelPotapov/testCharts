import { execFileSync } from 'node:child_process';
import { copyFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const tsc = fileURLToPath(import.meta.resolve('typescript/bin/tsc'));
const output = new URL('lib/', root);

await rm(output, { recursive: true, force: true });
execFileSync(process.execPath, [tsc, '-p', 'tsconfig.lib.json'], { cwd: root, stdio: 'inherit' });
await copyFile(new URL('charts/period-plan.css', root), new URL('period-plan.css', output));
