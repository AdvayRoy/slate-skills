import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const lockPath = path.join(root, 'skills-lock.json');
let lock;
try {
  lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
} catch (err) {
  console.error(`cannot read manifest ${lockPath}: ${err.message}`);
  process.exit(1);
}
if (!Array.isArray(lock.skills) || lock.skills.length === 0) {
  console.error(`manifest ${lockPath} has no skills array`);
  process.exit(1);
}
let ok = true;
for (const skill of lock.skills) {
  const file = path.join(root, 'skills', skill, 'SKILL.md');
  if (!fs.existsSync(file)) {
    console.error(`missing ${file}`);
    ok = false;
    continue;
  }
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch (err) {
    console.error(`cannot read ${file}: ${err.message}`);
    ok = false;
    continue;
  }
  if (!text.startsWith('---')) {
    console.error(`missing frontmatter: ${skill}`);
    ok = false;
  }
  if (!text.includes(`name: ${skill}`)) {
    console.error(`frontmatter name mismatch: ${skill}`);
    ok = false;
  }
}
if (!ok) process.exit(1);
console.log('manifest ok');
