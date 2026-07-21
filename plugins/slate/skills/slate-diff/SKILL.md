---
name: slate-diff
description: >
  Summarize an implemented patch for review. Use after files change to report behavior impact, exact validation, residual risk, and changed files without narrating the process.
---

# slate-diff

Produce a review-ready handoff for the actual change.

## Output

Omit empty fields.

```text
Result:
Files:
Behavior:
Verification:
Risk:
Unverified:
```

## Rules

- List changed files only; do not list every inspected file.
- Explain observable behavior and contract changes, not a line-by-line implementation diary.
- Distinguish added, changed, removed, and unchanged behavior when it matters.
- Include exact validation commands and outcomes.
- If checks failed, include the exact failing command and shortest decisive error.
- If a relevant check did not run, state `Unverified:` and why.
- Flag material risk in auth, security, payments, data migrations, deployment, secrets, external APIs, concurrency, live capital, and deletion paths.
- State `Files: none` when no files changed.
- Do not claim low risk solely because the diff is small.
