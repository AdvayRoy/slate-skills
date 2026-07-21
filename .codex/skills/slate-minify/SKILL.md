---
name: slate-minify
description: >
  Rewrite supplied technical prose into fewer tokens without changing meaning. Use for wordy agent output; preserve facts, evidence, uncertainty, commands, identifiers, and safety context.
---

# slate-minify

Perform semantic compression, not telegraphic damage.

## Priority

Preserve:

1. facts, decisions, and required actions
2. evidence, test outcomes, and error details
3. uncertainty, estimates, conditions, and caveats
4. ordering and approval boundaries
5. readable grammar

Remove repetition, filler, generic reassurance, redundant introductions, and optional background first.

## Rules

- Delete words only when the sentence retains the same meaning and confidence.
- Do not mechanically remove articles when readability suffers.
- Never remove or strengthen epistemic qualifiers such as `likely`, `may`, `estimated`, `appears`, or `unverified`.
- Do not invent abbreviations or deform words.
- Preserve exact code blocks, inline code, commands, paths, URLs, identifiers, API/library names, error strings, test outcomes, numbers, dates, versions, env vars, and secret references.
- Preserve security warnings, destructive-command ordering, migration sequencing, and recovery steps.
- Do not convert a recommendation into a requirement or an observation into a certainty.
- If compression would create ambiguity, retain the original wording.

## Output

Return only the minified version unless the user asks for a comparison or explanation.
