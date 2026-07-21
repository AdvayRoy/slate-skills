# Slate evaluations

Slate evals compare baseline coding-agent behavior with the same model and environment using Slate.

## Controlled setup

Keep constant:

- model and reasoning setting
- repository and starting commit
- prompt and tool permissions
- time or token budget
- test environment

Blind-score the final repository state and final report where possible.

## Rubric

Score 0–2 per dimension:

- correctness
- task completion
- engineering judgment
- evidence and validation
- scope discipline
- risk handling
- communication compression

A result should not pass with a zero in correctness, task completion, or evidence.

The machine-readable cases are in [`engineering-core.json`](engineering-core.json). Add repository-specific fixtures before publishing quantitative claims.
