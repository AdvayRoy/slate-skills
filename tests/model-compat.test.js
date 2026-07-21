import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const lock = JSON.parse(fs.readFileSync(path.join(root, 'skills-lock.json'), 'utf8'));
const mirrors = [path.join(root, '.codex', 'skills'), path.join(root, 'plugins', 'slate', 'skills')];
let ok = true;

function fail(message) { console.error(message); ok = false; }
function frontmatter(text, skill) {
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) { fail(`invalid frontmatter: ${skill}`); return ''; }
  return match[1];
}
function descriptionFrom(front, skill) {
  const lines = front.split('\n');
  const start = lines.findIndex((line) => line === 'description: >');
  if (start === -1) { fail(`missing folded description: ${skill}`); return ''; }
  const parts = [];
  for (let i = start + 1; i < lines.length; i += 1) {
    if (!lines[i].startsWith('  ')) break;
    parts.push(lines[i].trim());
  }
  return parts.join(' ');
}

for (const skill of lock.skills) {
  const canonicalPath = path.join(root, 'skills', skill, 'SKILL.md');
  const canonical = fs.readFileSync(canonicalPath, 'utf8');
  const description = descriptionFrom(frontmatter(canonical, skill), skill);
  if (description.length < 50) fail(`description too vague: ${skill}`);
  if (description.length > 320) fail(`description too long: ${skill}`);
  if (!description.toLowerCase().includes('use')) fail(`description lacks trigger language: ${skill}`);
  for (const phrase of ['think step by step', 'show your chain of thought', 'reveal your chain of thought']) {
    if (canonical.toLowerCase().includes(phrase)) fail(`reasoning-process prompt found in ${skill}: ${phrase}`);
  }
  for (const mirrorRoot of mirrors) {
    const mirrorPath = path.join(mirrorRoot, skill, 'SKILL.md');
    if (!fs.existsSync(mirrorPath)) { fail(`missing mirror: ${path.relative(root, mirrorPath)}`); continue; }
    if (fs.readFileSync(mirrorPath, 'utf8') !== canonical) fail(`stale mirror: ${path.relative(root, mirrorPath)}`);
  }
}

if (!ok) process.exit(1);
console.log('model compatibility ok');
