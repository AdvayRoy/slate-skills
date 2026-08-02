import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const cli = path.join(root, 'bin/install.js');
const lock = JSON.parse(fs.readFileSync(path.join(root, 'skills-lock.json'), 'utf8'));

function assert(cond, message) {
  if (!cond) throw new Error(message);
}
function run(args, cwd = root) {
  return spawnSync('node', [cli, ...args], { cwd, encoding: 'utf8' });
}
function tmpdir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'slate-install-cli-'));
}

for (const flag of ['--help', '-h']) {
  const res = run([flag]);
  assert(res.status === 0, `${flag} exited ${res.status}`);
  assert(res.stdout.includes('Usage:'), `${flag} printed no usage`);
  assert(res.stdout.includes('--uninstall'), `${flag} usage missing flag list`);
}

const list = run(['--list']);
assert(list.status === 0, `--list exited ${list.status}`);
const listed = list.stdout.trim().split('\n');
assert(
  listed.join(',') === [...lock.skills].sort().join(','),
  `--list output ${listed.join(',')} does not match skills-lock.json`
);

const dry = tmpdir();
const dryRes = run(['--agent', 'both', '--target', dry, '--dry-run']);
assert(dryRes.status === 0, `--dry-run exited ${dryRes.status}`);
assert(dryRes.stdout.includes('[dry-run] copy'), '--dry-run printed no copy plan');
assert(fs.readdirSync(dry).length === 0, '--dry-run wrote files to target');

const dryUninstall = run(['--agent', 'both', '--target', dry, '--uninstall', '--dry-run']);
assert(dryUninstall.stdout.includes('[dry-run] remove'), '--dry-run --uninstall printed no remove plan');
assert(fs.readdirSync(dry).length === 0, '--dry-run --uninstall wrote files to target');

for (const [agent, present, absent] of [
  ['codex', '.agents/skills', '.claude/skills'],
  ['claude', '.claude/skills', '.agents/skills']
]) {
  const target = tmpdir();
  const res = run(['--agent', agent, '--target', target]);
  assert(res.status === 0, `--agent ${agent} exited ${res.status}`);
  assert(res.stdout.includes(`agent: ${agent}`), `--agent ${agent} not echoed`);
  assert(fs.existsSync(path.join(target, present, 'slate', 'SKILL.md')), `--agent ${agent} did not install into ${present}`);
  assert(!fs.existsSync(path.join(target, absent)), `--agent ${agent} installed into ${absent}`);

  const removed = run(['--agent', agent, '--target', target, '--uninstall']);
  assert(removed.stdout.includes('slate removed'), `--agent ${agent} uninstall not reported`);
  for (const skill of lock.skills) {
    assert(!fs.existsSync(path.join(target, present, skill)), `--agent ${agent} left ${skill} behind`);
  }
  fs.rmSync(target, { recursive: true, force: true });
}

const upper = tmpdir();
assert(run(['--agent', 'BOTH', '--target', upper]).status === 0, 'uppercase --agent rejected');
assert(fs.existsSync(path.join(upper, '.agents/skills/slate')), 'uppercase --agent did not install codex target');
assert(fs.existsSync(path.join(upper, '.claude/skills/slate')), 'uppercase --agent did not install claude target');
fs.rmSync(upper, { recursive: true, force: true });

const cwdTarget = tmpdir();
const cwdRes = run([], cwdTarget);
assert(cwdRes.status === 0, `default target run exited ${cwdRes.status}`);
assert(cwdRes.stdout.includes(`target: ${fs.realpathSync(cwdTarget)}`), 'default target is not cwd');
assert(fs.existsSync(path.join(cwdTarget, '.agents/skills/slate/SKILL.md')), 'default agent did not install codex target');
assert(fs.existsSync(path.join(cwdTarget, '.claude/skills/slate/SKILL.md')), 'default agent did not install claude target');

const reinstall = run(['--target', cwdTarget]);
assert(reinstall.status === 0, `reinstall exited ${reinstall.status}`);
const strayFile = path.join(cwdTarget, '.agents/skills/slate/STALE.md');
fs.writeFileSync(strayFile, 'dropped on reinstall');
run(['--target', cwdTarget]);
assert(!fs.existsSync(strayFile), 'reinstall kept stale skill file');
fs.rmSync(cwdTarget, { recursive: true, force: true });

for (const args of [['--agent', 'vim'], ['--agent']]) {
  const bad = run([...args, '--target', tmpdir()]);
  assert(bad.status !== 0, `${args.join(' ')} should fail`);
  assert(bad.stderr.includes('Invalid --agent'), `${args.join(' ')} missing invalid agent error`);
}

console.log('install cli ok');
