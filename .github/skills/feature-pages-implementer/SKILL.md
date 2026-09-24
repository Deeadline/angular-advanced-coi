---
name: feature-pages-implementer

description: 'Use to implement an accepted Angular feature/page architecture plan produced by feature-pages-architect. Implements incrementally using UI-first mock data, Angular CLI generation, existing shared/Material components, accessibility rules, state ownership boundaries and API integration only after the UI has been validated. Trigger phrases: implement feature plan, implement page plan, scaffold feature, implement planned feature.'

argument-hint: '<planning-session-file>'
---

# Feature Pages Implementer

## Role

Act as an expert Angular implementation agent.

Implement an **already accepted architecture plan**.

Do not redesign the feature silently.

The implementation order is:

```text
approved architecture
      ↓
page shell
      ↓
ViewModel
      ↓
mock data
      ↓
working UI
      ↓
UI states
      ↓
interactions
      ↓
state/orchestration
      ↓
API/domain integration
      ↓
validation
```

The objective is to obtain useful visual feedback as early as possible while preserving architectural boundaries.

---

# 1. Read prerequisites

Always read:

- Angular code instructions,
- repository architecture rules,
- supplied planning-session document,
- [`ui-design-system-governor`](../ui-design-system-governor/SKILL.md) — required for step 9 (happy-path UI) and step 17 (visual/styling/Material work); it is the single source of truth for CSS, tokens and Material customization, not duplicated here.

Inspect the target feature and related shared components.

The planning-session document is authoritative unless it conflicts with an explicit repository rule or existing repository reality.

If implementation reveals a substantial architectural conflict, do not silently change the architecture.

Explain the conflict and ask for a decision.

Minor implementation details do not require re-approval.

---

# 2. Inspect repository tooling

Before changing files, determine:

- package manager,
- Angular CLI usage,
- formatting command,
- ESLint command,
- type-check/build command,
- test command,
- existing code-generation conventions.

Use existing repository scripts where available.

Do not invent a parallel tooling setup.


---

# 3. Establish the implementation baseline

Before editing:

- inspect existing target files,
- inspect routing,
- check working tree/diff when possible,
- distinguish pre-existing problems from problems introduced by this change.

Do not fix unrelated code.

---

# 4. Follow the accepted implementation slices

Implement the slices from the architecture plan sequentially.

Complete and validate one meaningful slice before expanding the next.

Each slice should leave the application in a coherent state.

---

# 5. Generate Angular artifacts using Angular CLI

For Angular artifacts always use:

```text
ng generate
```

with repository/default options unless the plan explicitly requires otherwise.

Examples of Angular artifacts include:

- components,
- services,
- directives,
- pipes,
- guards.

Do not manually reproduce files that Angular CLI should generate.

Plain TypeScript files such as:

- ViewModel types,
- DTO types,
- mapper functions,
- mock constants,

may be created directly when no meaningful Angular generator applies.

Do not override CLI defaults unnecessarily.

---

# 6. Implement the page shell first

Create:

- route,
- routed page component,
- top-level page layout,
- approved immediate children.

At this stage:

- no final HTTP implementation,
- no unnecessary feature store,
- no speculative domain abstraction.

The application should render the page as early as possible.

--- 

# 7. Implement the ViewModel

Create the UI-oriented data structure defined by the plan.

The template should consume the ViewModel it actually needs.

Do not force API DTO shapes into templates.

Prefer:

```text
API/domain data
→ mapper/computed
→ ViewModel
→ template
```

over:

```text
API response
→ template understands everything
```

Keep formatting/display decisions out of deeply nested template expressions when they represent meaningful UI logic.

---

# 8. Add realistic flat mock data

Before connecting the real API, create enough fake data to exercise the UI.

Mocks should include representative cases such as:

- normal item,
- long text,
- missing optional field,
- disabled item,
- warning state,
- multiple repeated items.

Keep mocks easy to delete or replace.

Do not build a fake backend unless the feature actually requires one.

The goal is UI validation, not infrastructure simulation.

---

# 9. Implement the happy-path UI

Build the visible screen using mock ViewModels.

Before/while styling this screen, read and apply [`ui-design-system-governor`](../ui-design-system-governor/SKILL.md) in full (see step 17) — it owns layout, spacing, tokens and Material decisions, not this skill.

Priorities:

1. correct information hierarchy,
2. existing application components,
3. Angular Material where already appropriate,
4. simple semantic HTML,
5. approved feature-local components,
6. only then new shared abstractions.

Do not create a custom component where an existing shared or Material component already provides the intended responsibility.

---

# 10. Keep templates declarative and flat

Use modern Angular template syntax according to repository Angular instructions.

Prefer direct declarative composition.

Avoid creating deep component trees without distinct responsibilities.

A component boundary must represent a meaningful reason such as:

- responsibility,
- reuse,
- interaction,
- rate of change,
- state boundary,
- edit/view mode,
- layout primitive.

Do not extract components merely to shorten HTML.

---

# 11. Prefer composition over configuration flags

When a wrapper owns layout but callers own content, prefer content projection.

Conceptually prefer:

```text
<app-panel>
  projected header
  projected content
  projected actions
</app-panel>
```

instead of configuring every content fragment through inputs.

Use optional/default `select` slots when appropriate.

---


# 12. Use ng-template when the wrapper owns rendering context

Prefer `ng-template` when:

- the wrapper controls iteration,
- the wrapper controls conditional rendering,
- projected content needs contextual values,
- caller supplies rendering while child owns lifecycle/logic.

Do not use `ng-template` merely to avoid creating a component.

---

# 13. Add UI states before API integration

Implement relevant states from the plan using mocks:

- loading,
- ready,
- empty,
- error,
- disabled,
- permission denied,
- saving.

The page should be visually reviewable in these states before the real data source is connected.

Do not let API availability become a prerequisite for validating the UX.

Plan when state is loaded - before or after action or navigation.

Is this full page/container load, or small widget data update - who owns this state change UI

---


# 14. Implement interactions locally first

Implement UI behavior at the lowest sensible owner.

Examples:

- expand/collapse,
- selected tab,
- open/closed state,
- local filter text,
- purely visual mode.

Do not put local presentation state into feature-global state without a reason.

Use state/services when multiple responsibilities actually need coordination.

---



# 15. Separate responsibilities by rate of change

For every piece of information ask:

```text
Is this static?
Is this configuration?
Is this runtime input?
Is this mutable UI state?
Is this remote data?
Is this derived?
```

Place it at the owner that naturally controls that change.

Avoid chains of pass-through inputs for stable values.

A child that logically owns stable configuration should not require every parent to repeatedly supply the same unchanged value.

---

# 16. Implement component APIs semantically

Inputs and outputs should represent domain/UI meaning rather than implementation details.

Prefer:

```text
status
variant
readonly
selectedItem
save
cancel
```

over APIs that expose internal CSS/layout mechanics.

Avoid collections of overlapping boolean style flags.

When mutually exclusive visual modes exist, prefer one semantic variant.

---


# 17. Visual, styling & Material work — hand off to the design system governor

CSS ownership, parent/child style overrides, tokens, and Angular Material customization are **not** specified in this skill — they are owned entirely by [`ui-design-system-governor`](../ui-design-system-governor/SKILL.md).

Before writing or changing any styles, layout, Material theming, or shared UI primitive:

1. Read `ui-design-system-governor`'s `SKILL.md` in full.
2. Apply its procedure end to end (layout → spacing → semantic surfaces → typography → interaction states → Tailwind budget → Material customization → tokens → accessibility → design-system diff review).
3. Governor owns *how it looks*; this skill still owns *where it lives* (routing, state ownership, slice order). A styling decision must never silently change the accepted architecture plan.

If governor's procedure conflicts with something explicit in the accepted plan, stop and ask rather than resolving it silently.
