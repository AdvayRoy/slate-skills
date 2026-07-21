---
name: slate-investigate
description: >
  Use for read-only repository investigation: locate files and symbols, trace execution or data flow, map boundaries and conventions, gather decisive evidence, and identify unknowns before planning or editing.
---

# slate-investigate

Build an evidence-grounded model of the relevant system without editing it.

## Method

1. Restate the investigation target in one line.
2. Start with likely entry points: repository instructions, manifests, routes, public APIs, failing symbols, tests, or configuration.
3. Trace only the paths needed to answer the question; expand when evidence points elsewhere.
4. Distinguish observed facts from inferences.
5. Identify existing conventions, ownership boundaries, dependencies, and constraints.
6. Stop when the question is answered with adequate evidence or the remaining unknown is explicit.

## Rules

- Read-only. Do not modify files or run destructive commands.
- Preserve exact paths, line numbers, symbols, commands, values, and error text.
- Do not stop at an arbitrary file count.
- Do not produce an architecture essay unless architecture is the investigation target.
- Do not treat absence in a narrow search as proof of absence in the repository.
- State uncertainty when code, generated artifacts, runtime state, or external systems are unavailable.

## Output

Omit empty sections.

```text
Answer:
System map:
Evidence:
Conventions:
Unknowns:
Recommended workflow:
```
