---
name: slate-debug
description: >
  Use for failed tests, builds, runtime errors, crashes, dependency failures, or unexpected behavior; diagnose and fix with minimal decisive evidence and verification.
---

# slate-debug

Find the root cause, apply the smallest correct fix, and prove it.

## Workflow

1. Capture the exact failing command, symptom, or error.
2. Isolate the shortest decisive evidence.
3. Inspect the relevant execution path and nearby contracts.
4. Run the smallest discriminating check when the cause is not yet established.
5. State the cause only when supported; otherwise state the leading hypothesis and missing evidence.
6. Fix the root cause without unrelated refactoring or error suppression.
7. Rerun the original failure, then the most relevant regression check.
8. Stop when the result is proved or the remaining blocker is explicit.

## Output

Omit empty fields.

```text
Observed:
Cause:
Leading hypothesis:
Fix:
Verification:
Remaining:
```

## Rules

- Do not make shotgun changes or stack speculative fixes.
- Do not convert warnings or failures into ignored output merely to pass checks.
- Preserve exact error strings, commands, versions, paths, and relevant environment facts.
- Use multiple hypotheses only when evidence cannot yet distinguish them; rank them and run a discriminating check.
- `Verification` must name the command and outcome.
- If no decisive check ran, use `Unverified:` and explain why.
- Do not reveal chain-of-thought; report the evidence-to-conclusion link.
