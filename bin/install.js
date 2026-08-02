#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const skillsRoot = path.join(repoRoot, 'skills');
const args = process.argv.slice(2);

class CliError extends Error {}

function arg(name, fallback=null) {
  const i = args.indexOf(name);
  if (i === -1) return fallback;
  const value = args[i + 1];
  if (value === undefined || value.startsWith('-')) throw new CliError(`${name} requires a value.`);
  return value;
}
function has(name) { return args.includes(name); }
function usage() {
  console.log(`slate-skills installer\n\nUsage:\n  node bin/install.js --agent codex|claude|both --target /path/to/repo\n\nFlags:\n  --agent <name>   codex, claude, both (default: both)\n  --target <dir>   target repo (default: cwd)\n  --dry-run        print actions, write nothing\n  --list           list skills\n  --uninstall      remove slate skills from target\n`);
}
function readSkillNames() {
  let entries;
  try {
    entries = fs.readdirSync(skillsRoot, { withFileTypes: true });
  } catch (err) {
    throw new CliError(`Cannot read skills directory ${skillsRoot}: ${err.message}`);
  }
  const names = entries.filter(e => e.isDirectory()).map(e => e.name).sort();
  if (names.length === 0) throw new CliError(`No skills found in ${skillsRoot}.`);
  return names;
}
function listSkills() {
  for (const name of readSkillNames()) console.log(name);
}
function copyDir(src, dest, dryRun) {
  if (dryRun) { console.log(`[dry-run] copy ${src} -> ${dest}`); return; }
  try {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.rmSync(dest, { recursive: true, force: true });
    fs.cpSync(src, dest, { recursive: true });
  } catch (err) {
    throw new CliError(`Failed to copy ${src} -> ${dest}: ${err.message}`);
  }
}
function removeDir(dest, dryRun) {
  if (dryRun) { console.log(`[dry-run] remove ${dest}`); return; }
  try {
    fs.rmSync(dest, { recursive: true, force: true });
  } catch (err) {
    throw new CliError(`Failed to remove ${dest}: ${err.message}`);
  }
}
function resolveTarget(dir, dryRun) {
  const resolved = path.resolve(dir);
  let stat;
  try {
    stat = fs.statSync(resolved);
  } catch (err) {
    if (err.code === 'ENOENT') {
      if (dryRun) return resolved;
      throw new CliError(`Target directory does not exist: ${resolved}`);
    }
    throw new CliError(`Cannot access target ${resolved}: ${err.message}`);
  }
  if (!stat.isDirectory()) throw new CliError(`Target is not a directory: ${resolved}`);
  return resolved;
}

function main() {
  if (has('--help') || has('-h')) { usage(); return; }
  if (has('--list')) { listSkills(); return; }

  const dryRun = has('--dry-run');
  const uninstall = has('--uninstall');
  const agent = String(arg('--agent', 'both')).toLowerCase();
  const valid = new Set(['codex', 'claude', 'both']);
  if (!valid.has(agent)) throw new CliError(`Invalid --agent ${agent}. Use codex, claude, or both.`);
  const target = resolveTarget(arg('--target', process.cwd()), dryRun);

  const targets = [];
  if (agent === 'codex' || agent === 'both') targets.push(path.join(target, '.agents', 'skills'));
  if (agent === 'claude' || agent === 'both') targets.push(path.join(target, '.claude', 'skills'));

  const skillNames = readSkillNames();
  for (const outRoot of targets) {
    for (const skill of skillNames) {
      const dest = path.join(outRoot, skill);
      if (uninstall) removeDir(dest, dryRun);
      else copyDir(path.join(skillsRoot, skill), dest, dryRun);
    }
  }

  const action = uninstall ? 'slate removed' : 'slate installed';
  console.log(dryRun ? `[dry-run] ${action}` : action);
  console.log(`target: ${target}`);
  console.log(`agent: ${agent}`);
}

try {
  main();
} catch (err) {
  if (err instanceof CliError) {
    console.error(`slate-skills: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
