# Changelog

## Unreleased

- Installer and sync script now fail loudly: filesystem and argument errors exit non-zero with a clear message instead of a raw stack trace or a false success line.
- `--agent` / `--target` reject missing values; `--target` must be an existing directory.
- Empty or unreadable `skills/` is an error instead of a silent no-op install.
- Manifest test reports unreadable or malformed `skills-lock.json` instead of throwing a bare `TypeError`.

## 0.1.0

Initial public V1.

Added skills:

- `slate`
- `slate-minify`
- `slate-debug`
- `slate-diff`
- `slate-review`
- `slate-commit`
- `slate-compress`
- `slate-run`

Added docs, optional local installer, tests, examples, and safety model.
