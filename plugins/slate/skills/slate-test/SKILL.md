---
name: slate-test
description: >
  Use to design, select, run, or assess validation for a change or failure. Cover decisive behavior, regressions, negative and boundary cases, integration points, and clearly distinguish passed, failed, unrun, unavailable, and inapplicable checks.
---

# slate-test

Prove the behavior that matters with the smallest sufficient validation set.

## Method

1. Identify the behavior or risk being validated.
2. Select the narrowest check capable of disproving the implementation.
3. Add regression coverage for the reported or likely failure mode.
4. Add negative, boundary, compatibility, integration, concurrency, or recovery cases when the change warrants them.
5. Run targeted checks first; run broader suites when shared contracts or high-risk paths changed.
6. Interpret failures. Do not merely list them.
7. Report what remains outside the evidence.

## Status vocabulary

Use exactly one status per check:

- `Passed` — command ran and met expectations.
- `Failed` — command ran and did not meet expectations.
- `Not run` — relevant but intentionally not executed.
- `Unable to run` — blocked by environment, dependency, permissions, or tooling.
- `Not applicable` — legitimately outside the change.

## Rules

- Never convert absence of failures into proof when the relevant path was not exercised.
- Preserve exact commands, test names, failures, versions, and environment constraints.
- Do not add brittle implementation-detail tests when behavior-level assertions are available.
- Do not demand full-suite execution for every tiny change; scale validation to blast radius.
- Testing may edit test files only when the user requested implementation or test creation. Otherwise provide a validation plan or run existing checks.

## Output

```text
Behavior under test:
Checks:
Coverage added:
Failures:
Unverified:
Verdict:
```
