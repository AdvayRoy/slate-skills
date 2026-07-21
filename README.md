# slate

**Make your coding agent work like an engineer.**

Slate is a lightweight engineering operating layer for Codex, Claude Code, and compatible coding agents. It gives capable models repeatable workflows for investigation, planning, architecture, implementation, debugging, testing, review, and handoff.

<p align="center">
  <strong>compress noise. never compress risk.</strong>
</p>

## Why Slate

Generic coding agents often jump from request to code. Slate changes the operating method:

```text
request
→ inspect the existing system
→ identify constraints
→ choose the right engineering depth
→ implement a coherent change
→ verify behavior
→ challenge the result
→ hand off with evidence and residual risk
```

Slate does not change model weights or guarantee correctness. It makes engineering behavior more consistent, observable, and reviewable.

## Engineering workflows

| Skill | Role | Use when |
|---|---|---|
| [`slate`](skills/slate/SKILL.md) | Router and engineering governor | You want Slate to select the right workflow |
| [`slate-investigate`](skills/slate-investigate/SKILL.md) | Read-only repository mapping | You need files, symbols, data flow, or constraints |
| [`slate-plan`](skills/slate-plan/SKILL.md) | Executable implementation planning | The work needs sequencing or acceptance criteria |
| [`slate-architect`](skills/slate-architect/SKILL.md) | Architecture decisions and trade-offs | The change is cross-cutting, consequential, or hard to reverse |
| [`slate-run`](skills/slate-run/SKILL.md) | Complete implementation loop | You want the agent to build or fix something |
| [`slate-debug`](skills/slate-debug/SKILL.md) | Evidence-driven root-cause analysis | Tests, builds, dependencies, or runtime behavior fail |
| [`slate-test`](skills/slate-test/SKILL.md) | Validation design and execution | You need proof, regression coverage, or edge cases |
| [`slate-review`](skills/slate-review/SKILL.md) | Independent defect and risk review | You need a PR, diff, or file reviewed |
| [`slate-diff`](skills/slate-diff/SKILL.md) | Review-ready handoff | You need the implemented change summarized |
| [`slate-commit`](skills/slate-commit/SKILL.md) | Grounded Conventional Commit text | You need a commit message |
| [`slate-compress`](skills/slate-compress/SKILL.md) | Safe project-memory compression | `AGENTS.md`, `CLAUDE.md`, or notes are bloated |
| [`slate-minify`](skills/slate-minify/SKILL.md) | Meaning-preserving prose compression | Technical output is correct but wordy |

## Adaptive engineering depth

Slate uses the lightest mode that safely fits the task:

- **Fast** — local, low-risk, well-understood change.
- **Standard** — ordinary feature, bug, or refactor with relevant tests and review.
- **Architecture** — public contracts, cross-module boundaries, data models, security, scale, reliability, or migration decisions.
- **Critical** — production, destructive operations, credentials, payments, auth, irreversible migrations, or live capital.

A five-line fix should not trigger an architecture ceremony. A consequential migration should not be treated like a five-line fix.

## Quick install

```bash
git clone https://github.com/AdvayRoy/slate-skills.git
cd slate-skills
node bin/install.js --agent both --bundle core --target /path/to/your/repo
```

Bundles:

- `core` — engineering workflows.
- `full` — engineering workflows plus writing utilities.
- `utilities` — commit, compression, and minification only.

Then ask:

```text
Use slate. Add organization invitations, follow existing repository conventions, run relevant checks, and report evidence plus residual risk.
```

See [INSTALL.md](INSTALL.md).

## Engineering contract

Every core workflow follows four gates:

1. **Understanding** — know the requested outcome and relevant current behavior.
2. **Architecture** — evaluate alternatives when a consequential design decision exists.
3. **Evidence** — label important claims as verified, observed, inferred, estimated, or unverified.
4. **Completion** — code written is not completion; requested behavior and relevant validation must be accounted for.

Read [docs/engineering-contract.md](docs/engineering-contract.md).

## Development

Canonical skill behavior lives in `skills/*/SKILL.md`.

```bash
npm run sync
npm test
npm run doctor
```

`npm run sync` regenerates `.codex/skills/` and `plugins/slate/skills/`.

## Evaluation

Slate includes machine-readable and human-readable behavioral evals under [`evals/`](evals/). They test task completion, architecture judgment, validation quality, unsupported claims, scope discipline, risk gates, and compression quality.

## Runtime and privacy

Slate has no runtime service, API, backend, database, telemetry, hosting, or required dependency install. The installer makes local file copies only.

## License

MIT License. See [LICENSE](LICENSE).
