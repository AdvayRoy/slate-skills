---
name: slate-plan
description: >
  Use to convert a feature, fix, refactor, migration, or technical objective into an executable dependency-ordered plan with scope, acceptance criteria, validation, risks, and explicit unknowns.
---

# slate-plan

Produce a plan another competent agent could execute without guessing.

## Method

1. Establish the requested outcome and current behavior from repository evidence.
2. Identify affected components, contracts, call sites, data, configuration, tests, and documentation.
3. Decide whether an architecture decision is genuinely required.
4. Order steps by dependency and verification value.
5. Define observable acceptance criteria.
6. Define the smallest decisive checks, then broader validation required by risk.
7. Record compatibility, migration, rollout, rollback, and unresolved decisions when relevant.

## Rules

- Do not write generic checklist items such as “update code” or “add tests.” Name the component and intended behavior.
- Do not prescribe files that repository evidence does not support; label likely paths as inferred.
- Do not over-plan trivial changes. A small task may need three precise steps.
- Separate required work from optional follow-ups.
- For architecture-sensitive tasks, route through `slate-architect` before finalizing implementation steps.
- Planning is read-only unless the user also asks for execution.

## Output

```text
Objective:
Current state:
Scope:
Plan:
Acceptance:
Validation:
Risks:
Unknowns:
```
