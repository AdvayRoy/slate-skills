#!/usr/bin/env node
import path from 'node:path';
import { repoRoot, skillsDir, listSkillNames, copyDir } from './lib.js';

const root = repoRoot(import.meta.url);
const skillsRoot = skillsDir(root);
const mirrors = [
  path.join(root, '.codex', 'skills'),
  path.join(root, 'plugins', 'slate', 'skills')
];

for (const mirror of mirrors) {
  for (const name of listSkillNames(skillsRoot)) {
    const dest = path.join(mirror, name);
    copyDir(path.join(skillsRoot, name), dest);
    console.log(`synced ${name} -> ${path.relative(root, dest)}`);
  }
}
