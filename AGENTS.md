# AGENTS.md — slate

This repository builds `slate`, an engineering operating layer for coding agents.

## Product promise

Slate makes coding agents work more like disciplined engineers and architects by providing repeatable workflows. Do not claim that Slate changes model weights, guarantees correctness, or turns every model into a senior engineer.

## Core law

Compress noise. Never compress risk.

The target is the shortest complete engineering answer, not the shortest answer.

## Product rules

- README is the product front door.
- Every core skill must improve investigation, planning, architecture, implementation, debugging, testing, review, or handoff.
- Use the lightest workflow that safely fits the task; avoid both premature coding and unnecessary ceremony.
- Preserve conclusions, decisive evidence, uncertainty, compatibility impact, residual risk, and required next actions.
- Do not request or expose chain-of-thought. Report concise rationale and decisive evidence.
- Safe in-scope local edits and non-destructive validation are authorized for build/fix requests.
- Require confirmation for external writes, destructive actions, purchases, production deploys, credential changes, live-capital actions, or material scope expansion.

## Sources of truth

- `skills/*/SKILL.md` — canonical runtime behavior
- `docs/engineering-contract.md` — shared design contract
- `evals/` — behavioral cases and scoring
- `skills-lock.json` — canonical skill manifest
- `bin/install.js` — local installer
- `bin/doctor.js` — repository consistency checks

Distribution mirrors:

- `.codex/skills/`
- `plugins/slate/skills/`

## Development

```bash
npm run sync
npm test
npm run doctor
```

## Style

Compact, precise, grounded. Do not over-market, invent benchmarks, or add overlapping skills without a distinct engineering role.
