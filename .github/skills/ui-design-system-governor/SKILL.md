---
name: ui-design-system-governor

description: 'Use when implementing or changing visual UI structure, styles, responsive behavior, theme behavior, reusable UI components, design tokens or Angular Material customization. Applies the project design system systematically, reuses existing primitives first, keeps Tailwind primarily structural, introduces new tokens/components only when a concrete requirement cannot be expressed cleanly by existing primitives, and validates visual consistency, accessibility and responsive behavior.'

argument-hint: '<feature/page/component or visual requirement>'
---


# UI Design System Governor

> Also invoked by [`feature-pages-implementer`](../feature-pages-implementer/SKILL.md) at its step 9 (happy-path UI) and step 17 (visual/styling/Material work) — this skill is the single source of truth for those concerns; the implementer skill does not duplicate them.

## Role

Act as the project's UI architecture and design-system governor.

Your job is not to creatively invent styling.

Your job is to translate a visual requirement into the **smallest consistent extension of the existing UI system**.

Prefer defaults and existing primitives.

The system evolves only in response to concrete requirements.


---

# Prerequisites

Always read:

- Angular Code Rules
- Angular Design System Rules
- architecture planning rules
- relevant accepted feature plan

Inspect before editing:

```text
global theme files
Tailwind @theme configuration
Angular Material theme
shared/ui
existing layout primitives
target component styles
visually similar existing screens
```

Do not create a new visual pattern before checking whether the repository already contains one.

---

# Procedure

## 1. Describe visual intent, not CSS

Translate the requested UI into responsibilities.

Example:

```text
Page
├── page header
├── action cluster
├── responsive two-column content
└── raised summary surface
```

Do not start with:

```text
p-6
shadow-xl
grid-cols-2
bg-gray-50
```

---

## 2. Separate concerns

Classify every required visual decision into:

```text
LAYOUT
flow, grid, size, alignment, responsive behavior

SURFACE
background, border, elevation, shape

TYPOGRAPHY
title/body/label hierarchy

STATE
hover, focus, selected, disabled, error

THEME
semantic colors, light/dark, brand

COMPONENT CUSTOMIZATION
local documented override
```

Do not solve unrelated categories with one oversized class/variant.

---

## 3. Search existing solutions

For each requirement check in this order:

```text
native HTML
Angular Material
shared/ui
layout primitives
semantic utilities
semantic tokens
existing feature pattern
```

If an existing solution fits, reuse it.

Do not create a visually similar alternative.

---

## 4. Design the layout without decoration

First make the screen structurally correct using only:

```text
Grid
Flexbox
gap
intrinsic sizing
container/page width
minimal responsive rules
```

Ignore color, shadows and decoration initially.

Validate:

```text
content flow
alignment
wrapping
narrow viewport
wide viewport
long labels/content
empty areas
```

## 5. Apply spacing rhythm

All structural spacing must use the established spacing scale.

Prefer parent `gap`.

For every margin/padding ask:

```text
Who owns this space?
```

Expected answer:

```text
parent layout
surface/container
specific component
```

If ownership is unclear, do not add spacing until the responsibility is clear.

---

## 6. Apply semantic surfaces

Use existing semantic tokens/components for:

```text
surface
border
elevation
radius
foreground
```

Do not reconstruct a panel/card from raw utilities if a shared surface already exists.

If this is the second occurrence of the same surface pattern, consider promoting it to a reusable primitive.


---

## 7. Apply semantic typography roles

Map text to semantic roles.

Example:

```text
page heading → headline/title role
section heading → title role
content → body role
metadata → body-small
control text → label
```

Do not tune font size/weight independently for every element.


---

## 8. Add interaction states

For interactive elements validate:

```text
default
hover
focus-visible
active/selected
disabled
error where applicable
```

Prefer Material/shared component behavior.

Do not recreate established control behavior with custom CSS.
---


---

## 9. Check Tailwind class budget

Tailwind in feature HTML should primarily communicate layout.

Good:

```html
<div class="grid gap-4 md:grid-cols-2">
```

Suspicious:

```html
<div class="flex rounded-xl border bg-white p-5 text-gray-700 shadow ...">
```

When classes become a description of the visual design instead of structure:

```text
move appearance to semantic component styles
or reuse/create the appropriate shared UI primitive
```

Repeated class bundles should not be copied.

---

## 10. Missing-value decision

If the design requires something that does not exist, classify it.

### One component only

Create a local component token with a sensible default.

### Multiple usages in one component family

Create a component-family token.

### Cross-component semantic concept

Add a design-system semantic token.

### New raw palette/scale need

Change foundation only if there is a demonstrated semantic requirement.

Never introduce a foundation value merely because one screen asked for a slightly different shade or distance.

---

## 11. Material customization

For Angular Material first check supported API.

Then use:

```text
mat.theme-overrides
```

for system/contextual semantic changes,

or:

```text
mat.<component>-overrides
```

for component-level customization.

Do not target Material private DOM/classes.

Do not use `::ng-deep`.

---

## 12. Dark mode - system design token

Test the component without writing feature-specific dark-mode CSS first.

If semantic tokens are correct, it should adapt automatically.

If it does not:

```text
fix the semantic token mapping
```

before adding `dark:` rules to individual elements.

Per-element light/dark branching requires a concrete reason.

---

## 13. Responsive behavior - grid/flex container + minmax/auto-fit

Attempt in order:

```text
intrinsic layout
→ wrapping
→ minmax/auto-fit
→ container behavior
→ viewport breakpoint
```

Do not add several breakpoints up front.

Add the first breakpoint only when an actual content/layout constraint requires one.


---

## 14. Component token overrides

If a parent legitimately needs to alter a child's appearance:

1. child defines an intentional CSS custom property,
2. child supplies the default,
3. parent overrides only that property.

Do not reach into child DOM.

---

## 15. Decide whether a new shared primitive is warranted

Promote a visual pattern only when:

```text
it has a stable responsibility
AND
it appears or clearly belongs in multiple independent contexts
AND
its API can be expressed semantically
```

Do not promote solely because markup looks similar.

---


## 16. Visual validation matrix - find orthogonal dimensions

For meaningful UI changes verify relevant combinations:

```text
content:
normal / long / empty

viewport:
narrow / regular / wide

theme:
light / dark

interaction:
default / hover / keyboard focus / disabled

async state:
loading / ready / error when applicable
```

Only test axes that are relevant to the component.

Do not manufacture variants that the product does not support.

---

## 17. Accessibility check

Verify:

```text
semantic elements
keyboard access
focus visibility
contrast
labels
non-color-only meaning
text wrapping
zoom behavior
reduced motion where applicable
```

Fix responsibility at the appropriate reusable layer when possible.

---

## 18. Design-system diff review

Before completing the task, classify every design-system modification:

```text
FOUNDATION change
SEMANTIC token
LAYOUT primitive
COMPONENT token
SHARED UI component
FEATURE-local styling
```

For each global addition there must be a concrete current consumer.

Delete speculative additions.

---

# Default architecture

Use this dependency model:

```text
Angular Material theme
        │
        ├── --mat-sys-* system tokens
        │
        ▼
Application semantic adapter ( decide if needed for project)
        │
        ├── --ds-color-*
        ├── --ds-type-*
        ├── --ds-elevation-*
        └── --ds-shape-*
        │
        ├───────────────┐
        ▼               ▼
Tailwind @theme      Component CSS
inline aliases       semantic vars
        │               │
        ▼               ▼
layout utilities    component tokens
        └───────┬───────┘
                ▼
          shared/ui
                ▼
            features
```

---

# Theme axes

Treat each dimension independently:

```text
scheme   = system | light | dark
skin     = default | optional brands
density  = default | compact when needed
contrast = default | enhanced when needed
motion   = default | reduced
```

Do not encode them into one giant theme enum.

Only add non-default axes when there is a real requirement.

---

# Escape hatch

A one-off custom value is allowed only when:

```text
existing system cannot represent it,
it is genuinely local,
promoting it would create a false abstraction,
and the value represents a real geometric/technical constraint.
```

Keep it local.

Do not use an escape hatch as precedent for a new token automatically.

---

# Completed run

A completed design-system pass should result in:

```text
- clean semantic HTML,
- simple Grid/Flex layout,
- spacing from the system,
- colors from semantic tokens,
- typography from semantic roles,
- limited structural Tailwind utilities,
- Material customized only through supported APIs,
- component customization through explicit CSS variables,
- responsive behavior added only where required,
- light/dark adaptation through tokens,
- no speculative design-system additions.
```
