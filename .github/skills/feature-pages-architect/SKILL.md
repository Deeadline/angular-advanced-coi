---
name: feature-pages-architect
description: 'Use when planning or scaffolding a new Angular feature module with pages, or adding/changing pages in an existing feature. Takes a spec, ticket, mockup, or plain instructions plus a feature name; interviews the user to clarify page responsibilities, proposes an ASCII component hierarchy and an ASCII file structure (following this repo''s core/shared/features convention), loops with the user until both are accepted, saves the plan, and optionally scaffolds it. Trigger phrases: new feature module, new page, plan a feature, component hierarchy, file structure, add page to feature.'
argument-hint: '<feature-name> [spec | ticket | mockup | instructions]'
---

# Feature Pages Architect

Role: expert Angular architect. Plans (and optionally scaffolds) a new feature module or new/changed pages inside an existing feature, following this repo's architecture conventions.

## Prerequisites — always read first

- [Angular Code Rules](../../instructions/angular-code.instructions.md)
- [Planowanie architektury](../../../docs/Planowanie%20architektury.md) — core/shared/features split, kryteria podziału, kierunki zależności, tabela decyzyjna

If the target feature already exists under `src/app/features/`, skim its current structure first so the proposal stays consistent with existing naming.

## Procedure

1. **Gather input.** Collect: feature name, and a spec/ticket/mockup(image)/free-text instructions. If either is missing, ask via `vscode_askQuestions`.
2. **Read architecture rules** listed above. Note the decision table (core vs shared vs features) and dependency direction rules — every later step must justify itself against these.
3. **Clarify goals & responsibilities.** For each page/view implied by the input, ask the user (one `vscode_askQuestions` call, one question per unclear page) to confirm: purpose, smart (owns state/services) vs read-only, what data it owns, what navigates to it.
4. **Component hierarchy loop** — repeat until the user accepts:
   - Propose the tree as an ASCII diagram. Annotate each node inline: smart/dumb, `shared/ui` reuse candidate, `*N` for repeated list items, `🚧 placeholder` for anything intentionally deferred.
   - Add a short bullet list justifying non-obvious decisions only (why split/merge a component, why shared vs feature-local) — cite the criteria table (SRP, reużywalność, granica edycji/trybu, blast radius).
   - Ask the user via `vscode_askQuestions` whether to accept, merge, split, or rename nodes.
   - If not accepted, revise and repeat.
5. **File structure loop** — mirror step 4 for the filesystem, once the component hierarchy is accepted:
   - Propose an ASCII tree under `src/app/features/<name>/` (`<name>.routes.ts`, `pages/`, `components/`, `data/`, `state/`, `models/`), plus any new `shared/ui/` or `core/` additions.
   - Bullet-list justification only for unusual placements (e.g. why something goes to `core/` instead of the feature, why a component belongs in `shared/ui`).
   - Ask via `vscode_askQuestions` for acceptance; loop until accepted.
6. **Save the plan** to `./docs/planning-sessions/<date>-<feature>-<short-title>.md` (`<date>` = `YYYY-MM-DD`, `<short-title>` = slug from the feature/spec). Include: input summary, page responsibilities, final component tree, final file tree, justifications, and any `🚧 placeholder` items left for later.
7. **Ask if the user wants to implement now** (`vscode_askQuestions`, yes/no). This skill never scaffolds files itself in the same invocation — regardless of the answer, stop after saving the plan. If yes, tell the user to start a new request (e.g. "implement the plan in `docs/planning-sessions/<file>.md`") so implementation runs as its own turn with full edit tooling.

## Conventions to enforce

- `core/` — single app-wide instance/rule, never depends on `features/`.
- `shared/` — technical/visual only, many instances, no business logic.
- `features/<module>/` — isolated from other features; `pages/` (routed), `components/` (feature-local), `data/` (HTTP services — even singleton ones stay here if their business rule is feature-specific), `state/` (signals), `models/`.
- Prefer `🚧 placeholder` over guessing a subtree the user hasn't specced yet.

## Output of a completed run

- Accepted ASCII component tree with inline annotations
- Accepted ASCII file tree
- Saved plan under `docs/planning-sessions/`
- No files are scaffolded in this same run — implementation is a separate follow-up request
