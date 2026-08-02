#!/usr/bin/env node
import path from 'node:path';
import { repoRoot, skillsDir, listSkillNames, copyDir, removeDir } from './lib.js';

const root = repoRoot(import.meta.url);
const skillsRoot = skillsDir(root);
const args = process.argv.slice(2);

function arg(name, fallback=null) {
  const i = args.indexOf(name);
  return i === -1 ? fallback : args[i + 1] ?? true;
}
function has(name) { return args.includes(name); }
function usage() {
  console.log(`slate-skills installer\n\nUsage:\n  node bin/install.js --agent codex|claude|both --target /path/to/repo\n\nFlags:\n  --agent <name>   codex, claude, both (default: both)\n  --target <dir>   target repo (default: cwd)\n  --dry-run        print actions, write nothing\n  --list           list skills\n  --uninstall      remove slate skills from target\n`);
}
function listSkills() {
  for (const name of listSkillNames(skillsRoot)) {
    console.log(name);
  }
}

if (has('--help') || has('-h')) { usage(); process.exit(0); }
if (has('--list')) { listSkills(); process.exit(0); }

const agent = String(arg('--agent', 'both')).toLowerCase();
const target = path.resolve(String(arg('--target', process.cwd())));
const dryRun = has('--dry-run');
const uninstall = has('--uninstall');
const valid = new Set(['codex', 'claude', 'both']);
if (!valid.has(agent)) throw new Error(`Invalid --agent ${agent}. Use codex, claude, or both.`);

const targets = [];
if (agent === 'codex' || agent === 'both') targets.push(path.join(target, '.agents', 'skills'));
if (agent === 'claude' || agent === 'both') targets.push(path.join(target, '.claude', 'skills'));

const skillNames = listSkillNames(skillsRoot);
for (const outRoot of targets) {
  for (const skill of skillNames) {
    const dest = path.join(outRoot, skill);
    const src = path.join(skillsRoot, skill);
    if (uninstall) {
      if (dryRun) console.log(`[dry-run] remove ${dest}`);
      else removeDir(dest);
    } else if (dryRun) {
      console.log(`[dry-run] copy ${src} -> ${dest}`);
    } else {
      copyDir(src, dest);
    }
  }
}

console.log(uninstall ? 'slate removed' : 'slate installed');
console.log(`target: ${target}`);
console.log(`agent: ${agent}`);
