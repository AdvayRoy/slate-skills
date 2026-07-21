import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const installer = path.join(root, 'bin/install.js');

function run(args) {
  execFileSync('node', [installer, ...args], { stdio: 'inherit' });
}
function exists(base, target, skill) {
  return fs.existsSync(path.join(base, target, skill, 'SKILL.md'));
}

const full = fs.mkdtempSync(path.join(os.tmpdir(), 'slate-full-'));
run(['--agent', 'both', '--bundle', 'full', '--target', full]);
for (const target of ['.agents/skills', '.claude/skills']) {
  for (const skill of ['slate', 'slate-architect', 'slate-test', 'slate-minify']) {
    if (!exists(full, target, skill)) throw new Error(`missing full install ${target}/${skill}`);
  }
}
run(['--agent', 'both', '--bundle', 'full', '--target', full, '--uninstall']);
if (fs.existsSync(path.join(full, '.agents/skills/slate'))) throw new Error('full uninstall failed');

const core = fs.mkdtempSync(path.join(os.tmpdir(), 'slate-core-'));
run(['--agent', 'codex', '--bundle', 'core', '--target', core]);
if (!exists(core, '.agents/skills', 'slate-architect')) throw new Error('core missing slate-architect');
if (exists(core, '.agents/skills', 'slate-minify')) throw new Error('core unexpectedly installed utility');

const utilities = fs.mkdtempSync(path.join(os.tmpdir(), 'slate-utilities-'));
run(['--agent', 'claude', '--bundle', 'utilities', '--target', utilities]);
if (!exists(utilities, '.claude/skills', 'slate-minify')) throw new Error('utilities missing slate-minify');
if (exists(utilities, '.claude/skills', 'slate-run')) throw new Error('utilities unexpectedly installed core skill');

console.log('install ok');
