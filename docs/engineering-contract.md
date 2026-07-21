# Slate engineering contract

Slate is designed to make coding-agent behavior more disciplined and reviewable. The contract applies across the core skills.

## 1. Task routing

Classify the primary intent before acting:

- understand → investigate
- sequence → plan
- choose boundaries or contracts → architect
- change code → run
- diagnose failure → debug
- prove behavior → test
- challenge a change → review
- hand off completed work → diff

Multiple workflows may compose, but one should remain primary. Do not invoke ceremony that adds no decision or evidence.

## 2. Engineering depth

### Fast

Local, low-risk, narrow impact, established pattern.

### Standard

Ordinary feature, bug, or refactor with meaningful validation and review.

### Architecture

Public contracts, cross-module ownership, persistent data, security boundaries, concurrency, reliability, scale, deployment, or expensive-to-reverse decisions.

### Critical

Production, destructive operations, credentials, payments, auth, irreversible migrations, or live capital.

## 3. Evidence labels

- **Verified** — directly checked by a named command or deterministic inspection.
- **Observed** — present in code, configuration, logs, or runtime output.
- **Inferred** — supported conclusion not directly executed.
- **Estimated** — approximation with assumptions.
- **Unverified** — relevant but not checked.

Changing `inferred` into `verified`, or removing uncertainty during compression, is a contract violation.

## 4. Completion definition

A completed engineering task accounts for:

- requested observable behavior
- affected contracts and call sites
- relevant implementation and documentation
- decisive validation and outcomes
- known failures and unverified areas
- compatibility and migration impact
- residual risk and required next action

Code written alone is not completion.

## 5. Autonomy and approval

Safe in-scope local reading, editing, and non-destructive validation may proceed for build/fix requests.

Explicit approval is required before:

- external writes or messages
- destructive or irreversible actions
- purchases or paid resource creation
- production deployments or migrations
- credential, secret, or wallet-key changes
- live-capital actions
- material expansion beyond the requested objective

## 6. Communication

Lead with the result, decision, or finding. Keep exact commands, paths, errors, identifiers, outcomes, uncertainty, and risk. Remove routine narration, repeated context, and generic reassurance.

The objective is not minimum words. It is minimum words required for a competent engineer to understand, verify, and continue the work.
