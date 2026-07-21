---
name: slate-commit
description: >
  Generate a Conventional Commit message from the actual staged or supplied change. Use for commit subjects, optional bodies, breaking-change notes, or changelog-ready summaries.
---

# slate-commit

Write a commit message grounded in the actual change.

## Subject

```text
<type>(<scope>): <imperative summary>
```

Types:

- `feat`
- `fix`
- `refactor`
- `perf`
- `docs`
- `test`
- `chore`
- `build`
- `ci`
- `style`
- `revert`

## Rules

- Inspect the staged or supplied diff when available.
- Describe the dominant user-visible or engineering outcome, not the editing process.
- Use imperative mood: `add`, `fix`, `remove`.
- Prefer 50 characters or fewer; hard cap 72.
- No trailing period.
- Include a body only for non-obvious rationale, migrations, security implications, reverts, issue links, or breaking changes.
- Use `!` and a `BREAKING CHANGE:` footer only when the change is actually incompatible.
- Do not invent scope, tests, issue numbers, or breaking behavior.
- Never add AI attribution unless repository policy requires it.
- Return one code block containing only the commit message.

## Boundary

Generate text only. Do not stage, commit, amend, tag, or push.
