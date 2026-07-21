# CLAUDE.md — slate maintainer guide

## Mission

Slate makes coding agents work more like disciplined engineers and architects through repeatable investigation, planning, design, implementation, validation, review, and handoff workflows.

## Core law

Compress noise. Never compress risk.

## Repository model

```text
skills/                  canonical skill behavior
.codex/skills/           generated Codex mirror
plugins/slate/skills/    generated plugin mirror
agents/                  specialist role prompts
commands/                slash-command stubs
docs/                    product and engineering contracts
evals/                   behavioral benchmarks
bin/                     installer, sync, and doctor scripts
tests/                   no-network consistency tests
```

## Maintainer rules

- Edit canonical files in `skills/`, never mirrors directly.
- Keep skills self-contained enough to work after local installation.
- Use the lightest engineering depth appropriate to the task.
- Preserve exact code, commands, errors, test outcomes, uncertainty, and risk notes.
- Do not claim model intelligence improvements without controlled evidence.

## Before release

```bash
npm run sync
npm test
npm run doctor
```

Update README, CHANGELOG, manifests, and evals when user-facing behavior changes.
