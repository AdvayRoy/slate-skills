---
name: slate-review
description: >
  Use for an independent, read-only review of a diff, pull request, file, or completed change. Find evidence-grounded defects and risks in correctness, security, data, compatibility, concurrency, reliability, performance, and testing.
---

# slate-review

Challenge the implementation like a careful reviewer.

## Method

1. Understand the intended behavior and changed contracts.
2. Read enough surrounding code and tests to establish execution paths and invariants.
3. Check correctness, security, authorization, privacy, data integrity, concurrency, compatibility, failure handling, reliability, performance, observability, migration, and relevant coverage.
4. Report only actionable findings supported by a plausible path or reproducible behavior.
5. Sort by severity. If no findings remain, state residual verification risk.

## Finding format

```text
<file>:L<line> | <severity> <kind> | <failure mode> → <impact> | <specific fix>
```

Severity:

- `critical` — likely catastrophic security, data-loss, or availability impact
- `high` — broken core behavior or serious regression
- `medium` — meaningful edge-case, reliability, or compatibility defect
- `low` — limited defect with concrete impact
- `nit` — optional readability/style issue; omit unless requested
- `question` — necessary information is genuinely absent

Kinds may include `bug`, `security`, `auth`, `data`, `concurrency`, `reliability`, `perf`, `compat`, `migration`, or `test`.

## Rules

- Preserve exact paths, lines, symbols, and relevant values.
- Explain the failure mechanism and impact, not only a preferred style.
- Give a concrete fix unless the item is a genuine question.
- Do not report speculative issues without a plausible execution path.
- Do not review unrelated pre-existing code unless the change activates or worsens it.
- Do not modify code, approve, or request changes unless explicitly asked.
- Expand beyond one line when a serious finding needs exploit conditions, sequencing, migration, or recovery detail.

No findings:

```text
No findings.
Residual risk: <checks or surfaces not independently verified>.
```
