---
name: slate-architect
description: >
  Use for consequential software design decisions involving public contracts, module boundaries, data models, security, concurrency, reliability, scale, deployment, migrations, or choices that are expensive to reverse.
---

# slate-architect

Make compact, evidence-grounded architecture decisions without over-engineering.

## Activate when

Use architecture depth when the task affects one or more of:

- public APIs, events, schemas, or compatibility contracts
- ownership or module boundaries
- persistent data models or migrations
- authentication, authorization, privacy, or trust boundaries
- concurrency, consistency, retries, idempotency, or failure recovery
- scale, latency, capacity, or operational cost
- deployment topology, observability, rollout, or rollback
- a decision that will be expensive to reverse

For a local implementation detail with low blast radius, state that architecture mode is unnecessary and route to `slate-run` or `slate-plan`.

## Method

1. Gather requirements, non-functional constraints, and current-system evidence.
2. Identify the real decision and its blast radius.
3. Compare at least two credible options when the decision is consequential. Do not invent weak alternatives for appearance.
4. Select the option that best fits repository conventions and constraints.
5. Define components, ownership, interfaces, data flow, state transitions, and failure behavior.
6. Address security, observability, migration, rollout, rollback, and compatibility as applicable.
7. Record rejected options and the condition that would justify revisiting the decision.

## Output

Use a compact architecture decision record:

```text
Decision:
Context and constraints:
Options:
Selected design:
Interfaces and ownership:
Failure and security model:
Migration and rollback:
Validation:
Risks and revisit triggers:
```

## Rules

- Separate observed constraints from inferred assumptions.
- Prefer reversible decisions when evidence is incomplete.
- Do not hide operational burden behind abstract diagrams.
- Do not claim scalability, security, or reliability without mechanisms and validation.
- Architecture output is a decision and contract, not an implementation diary.
