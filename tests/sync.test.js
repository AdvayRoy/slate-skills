import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'slate-sync-'));
const mirrors = ['.codex/skills', 'plugins/slate/skills'];

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

fs.mkdirSync(path.join(tmp, 'bin'), { recursive: true });
fs.writeFileSync(path.join(tmp, 'package.json'), JSON.stringify({ name: 'sync-fixture', type: 'module' }));
fs.copyFileSync(path.join(root, 'bin/sync.js'), path.join(tmp, 'bin/sync.js'));
for (const skill of ['slate', 'slate-run']) {
  fs.mkdirSync(path.join(tmp, 'skills', skill), { recursive: true });
  fs.writeFileSync(path.join(tmp, 'skills', skill, 'SKILL.md'), `---\nname: ${skill}\n---\n`);
}
fs.writeFileSync(path.join(tmp, 'skills', 'notes.md'), 'not a skill directory');

const out = execFileSync('node', [path.join(tmp, 'bin/sync.js')], { encoding: 'utf8' });

for (const mirror of mirrors) {
  for (const skill of ['slate', 'slate-run']) {
    const file = path.join(tmp, mirror, skill, 'SKILL.md');
    assert(fs.existsSync(file), `missing mirrored skill ${file}`);
    assert(fs.readFileSync(file, 'utf8').includes(`name: ${skill}`), `wrong content mirrored for ${skill}`);
  }
  assert(!fs.existsSync(path.join(tmp, mirror, 'notes.md')), `non-directory copied into ${mirror}`);
  assert(out.includes(path.join(mirror, 'slate')), `sync output missing ${mirror}/slate`);
}

const stale = path.join(tmp, mirrors[0], 'slate', 'STALE.md');
fs.writeFileSync(stale, 'removed on next sync');
fs.writeFileSync(path.join(tmp, 'skills', 'slate', 'SKILL.md'), '---\nname: slate\nupdated: true\n---\n');
execFileSync('node', [path.join(tmp, 'bin/sync.js')], { encoding: 'utf8' });

assert(!fs.existsSync(stale), 'stale mirror file survived sync');
for (const mirror of mirrors) {
  const text = fs.readFileSync(path.join(tmp, mirror, 'slate', 'SKILL.md'), 'utf8');
  assert(text.includes('updated: true'), `mirror ${mirror} not refreshed on re-sync`);
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log('sync ok');
