#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const skillsRoot = path.join(root, 'skills');
const mirrors = [
  path.join(root, '.codex', 'skills'),
  path.join(root, 'plugins', 'slate', 'skills')
];

const SKILL_NAME = /^[a-z0-9][a-z0-9._-]*$/i;

for (const mirror of mirrors) {
  fs.mkdirSync(mirror, { recursive: true });
  for (const entry of fs.readdirSync(skillsRoot, { withFileTypes: true })) {
    const name = entry.name;
    if (!entry.isDirectory() || !SKILL_NAME.test(name)) continue;
    const src = path.join(skillsRoot, name);
    const dest = path.join(mirror, name);
    if (path.dirname(path.resolve(dest)) !== mirror) throw new Error(`Refusing to write outside ${mirror}: ${dest}`);
    fs.rmSync(dest, { recursive: true, force: true });
    fs.cpSync(src, dest, { recursive: true });
    console.log(`synced ${name} -> ${path.relative(root, dest)}`);
  }
}
