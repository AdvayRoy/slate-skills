#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const skillsRoot = path.join(repoRoot, 'skills');
const lock = JSON.parse(fs.readFileSync(path.join(repoRoot, 'skills-lock.json'), 'utf8'));
const args = process.argv.slice(2);

const CORE = new Set([
  'slate',
  'slate-investigate',
  'slate-plan',
  'slate-architect',
  'slate-run',
  'slate-debug',
  'slate-test',
  'slate-review',
  'slate-diff'
]);
const UTILITIES = new Set(['slate-commit', 'slate-compress', 'slate-minify']);

function arg(name, fallback = null) {
  const i = args.indexOf(name);
  return i === -1 ? fallback : args[i + 1] ?? true;
}
function has(name) { return args.includes(name); }
function usage() {
  console.log(`slate-skills installer\n\nUsage:\n  node bin/install.js --agent codex|claude|both --bundle core|full|utilities --target /path/to/repo\n\nFlags:\n  --agent <name>    codex, claude, both (default: both)\n  --bundle <name>   core, full, utilities (default: full)\n  --minimal         alias for --bundle core\n  --target <dir>    target repo (default: cwd)\n  --dry-run         print actions, write nothing\n  --list            list canonical skills and bundles\n  --uninstall       remove selected Slate skills from target\n`);
}
function selectedSkills(bundle) {
  if (bundle === 'full') return [...lock.skills];
  if (bundle === 'core') return lock.skills.filter((name) => CORE.has(name));
  if (bundle === 'utilities') return lock.skills.filter((name) => UTILITIES.has(name));
  throw new Error(`Invalid --bundle ${bundle}. Use core, full, or utilities.`);
}
function listSkills() {
  console.log('core:');
  for (const name of selectedSkills('core')) console.log(`  ${name}`);
  console.log('utilities:');
  for (const name of selectedSkills('utilities')) console.log(`  ${name}`);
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
const bundle = has('--minimal') ? 'core' : String(arg('--bundle', 'full')).toLowerCase();
const target = path.resolve(String(arg('--target', process.cwd())));
const dryRun = has('--dry-run');
const uninstall = has('--uninstall');
const validAgents = new Set(['codex', 'claude', 'both']);
if (!validAgents.has(agent)) throw new Error(`Invalid --agent ${agent}. Use codex, claude, or both.`);

const skillNames = selectedSkills(bundle);
for (const skill of skillNames) {
  const src = path.join(skillsRoot, skill);
  if (!fs.existsSync(path.join(src, 'SKILL.md'))) throw new Error(`Missing canonical skill: ${skill}`);
}

const targets = [];
if (agent === 'codex' || agent === 'both') targets.push(path.join(target, '.agents', 'skills'));
if (agent === 'claude' || agent === 'both') targets.push(path.join(target, '.claude', 'skills'));

for (const outRoot of targets) {
  for (const skill of skillNames) {
    const dest = path.join(outRoot, skill);
    if (uninstall) removeDir(dest, dryRun);
    else copyDir(path.join(skillsRoot, skill), dest, dryRun);
  }
}

console.log(uninstall ? 'slate removed' : 'slate installed');
console.log(`target: ${target}`);
console.log(`agent: ${agent}`);
console.log(`bundle: ${bundle}`);
console.log(`skills: ${skillNames.length}`);
