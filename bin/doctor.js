#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const lock = JSON.parse(fs.readFileSync(path.join(root, 'skills-lock.json'), 'utf8'));
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const plugin = JSON.parse(fs.readFileSync(path.join(root, '.claude-plugin', 'manifest.json'), 'utf8'));
const mirrors = [path.join(root, '.codex', 'skills'), path.join(root, 'plugins', 'slate', 'skills')];
let ok = true;

function fail(message) { console.error(`FAIL ${message}`); ok = false; }
function pass(message) { console.log(`PASS ${message}`); }

if (pkg.version !== lock.version || plugin.version !== lock.version) {
  fail(`version drift package=${pkg.version} lock=${lock.version} plugin=${plugin.version}`);
} else pass(`version ${lock.version}`);

const seen = new Set();
for (const skill of lock.skills) {
  if (seen.has(skill)) fail(`duplicate skill ${skill}`);
  seen.add(skill);
  const canonicalPath = path.join(root, 'skills', skill, 'SKILL.md');
  if (!fs.existsSync(canonicalPath)) { fail(`missing canonical ${skill}`); continue; }
  const canonical = fs.readFileSync(canonicalPath, 'utf8');
  if (!canonical.startsWith('---\n')) fail(`missing frontmatter ${skill}`);
  if (!canonical.includes(`name: ${skill}`)) fail(`frontmatter name mismatch ${skill}`);
  if (!canonical.includes('description: >')) fail(`missing description ${skill}`);
  for (const mirrorRoot of mirrors) {
    const mirrorPath = path.join(mirrorRoot, skill, 'SKILL.md');
    if (!fs.existsSync(mirrorPath)) { fail(`missing mirror ${path.relative(root, mirrorPath)}`); continue; }
    if (fs.readFileSync(mirrorPath, 'utf8') !== canonical) fail(`stale mirror ${path.relative(root, mirrorPath)}`);
  }
}

const pluginSkills = plugin.skills.map((entry) => entry.split('/').at(-1));
if (JSON.stringify(pluginSkills) !== JSON.stringify(lock.skills)) fail('plugin skill order/content differs from lock');
else pass(`${lock.skills.length} canonical skills`);

if (!fs.existsSync(path.join(root, 'evals', 'engineering-core.json'))) fail('missing machine-readable evals');
else pass('engineering evals present');

if (!ok) process.exit(1);
console.log('slate doctor: healthy');
