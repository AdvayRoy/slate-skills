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

function fail(message) {
  console.error(`slate sync: ${message}`);
  process.exit(1);
}

let entries;
try {
  entries = fs.readdirSync(skillsRoot, { withFileTypes: true });
} catch (err) {
  fail(`cannot read skills directory ${skillsRoot}: ${err.message}`);
}
const skillNames = entries.filter(e => e.isDirectory()).map(e => e.name).sort();
if (skillNames.length === 0) fail(`no skills found in ${skillsRoot}`);

for (const mirror of mirrors) {
  try {
    fs.mkdirSync(mirror, { recursive: true });
  } catch (err) {
    fail(`cannot create mirror ${path.relative(root, mirror)}: ${err.message}`);
  }
  for (const name of skillNames) {
    const src = path.join(skillsRoot, name);
    const dest = path.join(mirror, name);
    try {
      fs.rmSync(dest, { recursive: true, force: true });
      fs.cpSync(src, dest, { recursive: true });
    } catch (err) {
      fail(`cannot sync ${name} -> ${path.relative(root, dest)}: ${err.message}`);
    }
    console.log(`synced ${name} -> ${path.relative(root, dest)}`);
  }
}
