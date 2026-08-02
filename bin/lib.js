import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve the repo root from an `import.meta.url` in bin/ or tests/.
export function repoRoot(importMetaUrl) {
  return path.resolve(path.dirname(fileURLToPath(importMetaUrl)), '..');
}

export function skillsDir(root) {
  return path.join(root, 'skills');
}

// Directory names under `skillsRoot`, sorted for deterministic ordering.
export function listSkillNames(skillsRoot) {
  return fs
    .readdirSync(skillsRoot)
    .filter(n => fs.statSync(path.join(skillsRoot, n)).isDirectory())
    .sort();
}

export function copyDir(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true });
}

export function removeDir(dest) {
  fs.rmSync(dest, { recursive: true, force: true });
}
