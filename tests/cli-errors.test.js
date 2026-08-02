import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const install = path.join(root, 'bin/install.js');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'slate-cli-'));
const file = path.join(tmp, 'not-a-dir');
fs.writeFileSync(file, '');

function run(args) {
  return spawnSync('node', [install, ...args], { encoding: 'utf8' });
}

const cases = [
  { args: ['--agent', 'vim'], match: /Invalid --agent/ },
  { args: ['--agent'], match: /--agent requires a value/ },
  { args: ['--target'], match: /--target requires a value/ },
  { args: ['--target', path.join(tmp, 'missing')], match: /does not exist/ },
  { args: ['--target', file], match: /not a directory/ }
];

for (const { args, match } of cases) {
  const result = run(args);
  if (result.status !== 1) throw new Error(`expected exit 1 for ${args.join(' ')}, got ${result.status}`);
  if (!match.test(result.stderr)) throw new Error(`expected stderr ${match} for ${args.join(' ')}, got: ${result.stderr}`);
  if (/\n\s+at /.test(result.stderr)) throw new Error(`expected no stack trace for ${args.join(' ')}`);
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log('cli errors ok');
