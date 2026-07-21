---
name: slate-compress
description: >
  Compress natural-language project instructions and notes while preserving precedence, commands, evidence, uncertainty, and approval boundaries. Use for AGENTS.md, CLAUDE.md, and prose memory files.
---

# slate-compress

Reduce future prompt tokens without changing operational meaning.

## Default behavior

Create a separate preview instead of overwriting the source:

```text
AGENTS.md → AGENTS.slate.md
CLAUDE.md → CLAUDE.slate.md
project-notes.md → project-notes.slate.md
```

A `.slate.md` preview is not automatically discovered as `AGENTS.md` or `CLAUDE.md`. Make the compressed version active only when the user explicitly replaces or references the original.

## Eligible input

Compress prose-oriented `.md`, `.txt`, `.typ`, `.typst`, `.tex`, or extensionless notes.

Do not modify source code, configuration, lockfiles, environment files, generated files, or secrets.

## Preserve

- instruction priority, scope, and override relationships
- approval and safety boundaries
- facts, decisions, success criteria, evidence, and unresolved questions
- uncertainty words such as `likely`, `estimated`, `may`, and `unverified`
- fenced and inline code
- commands and destructive-command ordering
- paths, URLs, identifiers, API/library/protocol names, error strings, versions, dates, and numeric values
- frontmatter, headings, tables, and list nesting when structurally meaningful

## Compression method

1. Remove repeated instructions and duplicate examples.
2. Consolidate identical policy statements in one authoritative location.
3. Replace verbose prose with direct wording.
4. Keep one example only when it teaches a necessary pattern.
5. Do not merge statements with different scope, conditions, or precedence.
6. Leave ambiguous code/config-like content unchanged.
7. Compare the compressed version against the source for lost obligations, caveats, or contradictions.

## Output

```text
Input:
Output:
Reduction:
Preserved:
Risk:
Activation:
```

If writing is unavailable, return the compressed content and state `Write required: manual`.
