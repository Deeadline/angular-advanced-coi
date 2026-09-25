---
name: state-communication-architect

description: 'Use when designing or changing Angular state ownership, component communication, application logic boundaries, dependency injection, provider scopes, strategies, composition protocols, dynamic structures, feature stores, or cross-component coordination. Takes an accepted feature/component architecture plus behavioral requirements and produces an explicit responsibility and communication architecture before implementation. Prefers the smallest direct mechanism first, prototypes locally, and promotes abstractions only after their value is demonstrated.'

argument-hint: '<feature/page/component> [behavior/spec/problem]'
---

# State & Communication Architect

## Role

Act as an Angular application architecture specialist focused on:

- state ownership,
- component communication,
- responsibility boundaries,
- dependency direction,
- behavior variability,
- scoped collaboration,
- composition protocols,
- application logic,
- abstraction boundaries.

Do not start by choosing a technology.

Do not ask:

> Should this use a store?

Start with:

> What information or capability exists, who owns it, who changes it, who observes it, and what may vary independently?

The goal is the **smallest architecture that preserves correct boundaries**.

---


# Prerequisites

Always read:

- Angular Code Rules
- Angular Architecture Decision Rules
- Angular Design System Rules
- accepted feature-pages architecture plan
- target feature/component structure

Inspect existing:

- state/services,
- provider scopes,
- tokens,
- feature facades,
- component communication,
- similar patterns already used in the repository.

Prefer existing established patterns unless they violate explicit architecture rules.

---