# Install Slate

Slate is a zero-runtime skills pack. No API keys, backend, network calls, or telemetry.

## Local installer

```bash
git clone https://github.com/AdvayRoy/slate-skills.git
cd slate-skills
node bin/install.js --agent both --bundle core --target /path/to/your/repo
```

### Flags

| Flag | Meaning |
|---|---|
| `--agent codex` | install to `.agents/skills` |
| `--agent claude` | install to `.claude/skills` |
| `--agent both` | install to both locations |
| `--bundle core` | engineering workflows |
| `--bundle full` | all skills; default |
| `--bundle utilities` | commit, compression, minification |
| `--minimal` | alias for `--bundle core` |
| `--target <dir>` | target repository |
| `--dry-run` | print actions without writing |
| `--list` | list canonical bundles |
| `--uninstall` | remove the selected bundle |

## Manual installation

Codex:

```bash
mkdir -p /path/to/project/.agents/skills
cp -R skills/* /path/to/project/.agents/skills/
```

Claude Code:

```bash
mkdir -p /path/to/project/.claude/skills
cp -R skills/* /path/to/project/.claude/skills/
```

## Verify the source repository

```bash
npm run sync
npm test
npm run doctor
```

## First prompt

```text
Use slate. Inspect this repository, choose the lightest safe engineering workflow, complete the requested change, run relevant checks, and report evidence plus residual risk.
```

For a design task:

```text
Use slate-architect. Compare credible designs for this change, select one based on repository constraints, and include interfaces, failure modes, migration, rollback, and validation.
```
