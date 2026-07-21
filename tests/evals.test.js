import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const file = path.join(root, 'evals', 'engineering-core.json');
const cases = JSON.parse(fs.readFileSync(file, 'utf8'));
let ok = true;

if (!Array.isArray(cases) || cases.length < 12) {
  console.error('engineering eval suite must contain at least 12 cases');
  ok = false;
}
const ids = new Set();
for (const item of cases) {
  for (const key of ['id', 'skill', 'prompt', 'must', 'must_not']) {
    if (!(key in item)) { console.error(`eval ${item.id ?? '<unknown>'} missing ${key}`); ok = false; }
  }
  if (ids.has(item.id)) { console.error(`duplicate eval id ${item.id}`); ok = false; }
  ids.add(item.id);
  if (!Array.isArray(item.must) || item.must.length === 0) { console.error(`eval ${item.id} has no pass criteria`); ok = false; }
  if (!Array.isArray(item.must_not)) { console.error(`eval ${item.id} must_not must be an array`); ok = false; }
}
if (!ok) process.exit(1);
console.log(`eval manifest ok (${cases.length} cases)`);
