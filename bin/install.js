#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const skillsRoot = path.join(repoRoot, 'skills');
const args = process.argv.slice(2);

const SKILL_NAME = /^[a-z0-9][a-z0-9._-]*$/i;

function arg(name, fallback=null) {
  const i = args.indexOf(name);
  if (i === -1) return fallback;
  const value = args[i + 1];
  if (value === undefined || value.startsWith('-')) throw new Error(`${name} requires a value.`);
  return value;
}
function has(name) { return args.includes(name); }
function skillDirs() {
  return fs.readdirSync(skillsRoot, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name)
    .filter(name => SKILL_NAME.test(name) && name !== '.' && name !== '..')
    .sort();
}
function resolveDest(outRoot, skill) {
  const dest = path.resolve(outRoot, skill);
  if (dest !== path.join(outRoot, skill) || path.dirname(dest) !== outRoot) {
    throw new Error(`Refusing to write outside ${outRoot}: ${dest}`);
  }
  return dest;
}
function usage() {
  console.log(`slate-skills installer\n\nUsage:\n  node bin/install.js --agent codex|claude|both --target /path/to/repo\n\nFlags:\n  --agent <name>   codex, claude, both (default: both)\n  --target <dir>   target repo (default: cwd)\n  --dry-run        print actions, write nothing\n  --list           list skills\n  --uninstall      remove slate skills from target\n`);
}
function listSkills() {
  for (const name of skillDirs()) console.log(name);
}
function copyDir(src, dest, dryRun) {
  if (dryRun) { console.log(`[dry-run] copy ${src} -> ${dest}`); return; }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true });
}
function removeDir(dest, dryRun) {
  if (dryRun) { console.log(`[dry-run] remove ${dest}`); return; }
  fs.rmSync(dest, { recursive: true, force: true });
}

if (has('--help') || has('-h')) { usage(); process.exit(0); }
if (has('--list')) { listSkills(); process.exit(0); }

const agent = String(arg('--agent', 'both')).toLowerCase();
const target = path.resolve(String(arg('--target', process.cwd())));
const dryRun = has('--dry-run');
const uninstall = has('--uninstall');
const valid = new Set(['codex', 'claude', 'both']);
if (!valid.has(agent)) throw new Error(`Invalid --agent ${agent}. Use codex, claude, or both.`);
if (!fs.existsSync(target) || !fs.statSync(target).isDirectory()) {
  throw new Error(`Invalid --target ${target}. Directory does not exist.`);
}
if (target === path.parse(target).root) throw new Error('Refusing to install into filesystem root.');

const targets = [];
if (agent === 'codex' || agent === 'both') targets.push(path.join(target, '.agents', 'skills'));
if (agent === 'claude' || agent === 'both') targets.push(path.join(target, '.claude', 'skills'));

const skillNames = skillDirs();
for (const outRoot of targets) {
  for (const skill of skillNames) {
    const dest = resolveDest(outRoot, skill);
    if (uninstall) removeDir(dest, dryRun);
    else copyDir(path.join(skillsRoot, skill), dest, dryRun);
  }
}

console.log(uninstall ? 'slate removed' : 'slate installed');
console.log(`target: ${target}`);
console.log(`agent: ${agent}`);
