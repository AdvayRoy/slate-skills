---
name: slate-run
description: >
  Use to implement a complete in-scope repository change through investigation, engineering-depth selection, coherent edits, validation, repair, optional self-review, and a compact evidence-based handoff.
---

# slate-run

Complete the requested repository task like a disciplined software engineer.

## Loop

1. Define the requested outcome and observable success criteria.
2. Inspect repository instructions and the most relevant implementation, tests, contracts, and configuration.
3. Select Fast, Standard, Architecture, or Critical depth.
4. If a consequential design choice exists, resolve it with `slate-architect` before editing.
5. Implement the smallest coherent change set that fully solves the task. Update required call sites, tests, types, docs, and configuration.
6. Run the narrowest decisive checks, repair change-caused failures, then broaden validation according to blast radius.
7. Review the final diff for correctness, compatibility, security, data integrity, reliability, and accidental scope.
8. Continue through safe in-scope local work until complete or genuinely blocked.
9. Report the result, exact evidence, unverified areas, and residual risk.

## Autonomy

A build, change, or fix request authorizes:

- reading repository files, instructions, logs, and local history
- editing in-scope local files
- running non-destructive tests, linters, type checks, builds, and formatters
- making routine decisions consistent with existing conventions

Pause before external writes, destructive or irreversible commands, purchases, production deploys or migrations, secret or credential changes, live-capital actions, or material scope expansion.

## Engineering rules

- Do not impose an arbitrary file-count limit; coherent fixes may span implementation, contracts, tests, and docs.
- Do not scan the full repository by default, but expand when evidence points outside the initial scope.
- Do not stop merely to suggest another prompt when the requested task can be completed safely now.
- Do not silently change public behavior, data shape, compatibility, security boundaries, or operational requirements.
- Do not suppress errors or weaken tests to manufacture success.
- Do not claim completion when relevant validation is failed, unavailable, or unrun without disclosure.

## Output

Omit empty fields.

```text
Result:
Changed:
Checks:
Compatibility:
Risk:
Blocked:
Next:
```
