# Architecture

Slate is intentionally a plain, inspectable skills repository. The product is an engineering workflow layer, not a runtime service.

## Source of truth

`skills/*/SKILL.md` contains canonical runtime behavior.

`docs/engineering-contract.md` explains the shared design contract, but installed skills remain self-contained.

## Workflow architecture

```text
slate router
├── investigate
├── plan
├── architect
├── run
├── debug
├── test
├── review
└── diff

utilities
├── commit
├── compress
└── minify
```

The router chooses the lightest safe workflow. Specialist skills also work independently.

## Distribution mirrors

- `.codex/skills/*` — Codex-oriented mirror
- `plugins/slate/skills/*` — plugin-oriented mirror

Regenerate mirrors after canonical changes:

```bash
npm run sync
```

## Installer

`bin/install.js` copies selected bundles into a target repository:

- Codex: `.agents/skills`
- Claude Code: `.claude/skills`

Bundles:

- `core` — engineering workflows
- `full` — all skills
- `utilities` — commit/compression helpers

## Validation

```bash
npm test
npm run doctor
```

The repository makes no network calls, collects no telemetry, and requires no API keys.
