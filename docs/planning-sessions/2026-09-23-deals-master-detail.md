# Plan: `deals` feature — master-detail list/view/edit

Date: 2026-09-23

## Input summary

- Feature name: `deals`
- No pre-existing `features/` directory in the repo — this is a brand-new feature.
- Spec provided as two mockups (`docs/spec/localhost_57418_deals.png`, `docs/spec/localhost_57418_deals_edit.png`):
  - **View mode**: left panel — filterable deal list (title, value, stage badge); right panel — selected deal's read-only details (title, description, stage badge, grid Value/Contact/Public), an Edit button, and a Tasks section (checkboxes, add-task input, "Archive completed" link).
  - **Edit mode**: right panel becomes a form (Title, Value, Stage select, Contact, Description, Public checkbox) with inline-editable task rows (title + priority) and Cancel/Save buttons.
  - Header: "New Deal" button (top-right).

## Clarified decisions

| Question | Decision |
|---|---|
| New Deal flow | Same panel switches to edit mode with an empty/default deal — no separate route |
| Deal selection & routing | URL reflects selected deal id: `/deals/:id` |
| Task editing scope | **Deferred** — tasks UI kept as `🚧 placeholder`, not designed in this pass |
| Stage/priority badge reuse | Kept feature-local (`StageBadge` in `features/deals`), not promoted to `shared/ui` — only one consumer exists today |
| Filtering | Client-side text filter, backed by a stub/fake API call in `deals-api.ts` (not a real backend endpoint yet) |

## Final component hierarchy

```
DealsPage                                  (routed: /deals, /deals/:id — smart: id from route param,
│                                            deals list via resource(), filterText signal, editMode signal,
│                                            save/cancel/new-deal handlers; filter input inline in template)
│
├── DealList                               (smart-ish — resource() list, passes filtered deals down)
│   └── DealListItem  *N                   (dumb — summary + value + StageBadge; output: select(id))
│       └── StageBadge                     (dumb — colored pill for stage)
│
├── [mode: view] DealView                  (dumb — read-only: title, description, grid Value/Contact/Public)
│   ├── StageBadge                         (reused instance)
│   └── 🚧 TaskList                        (placeholder — deferred)
│
└── [mode: edit] DealEditForm              (smart — Signal Forms: title/value/stage/contact/description/public)
    └── 🚧 TaskEditList                    (placeholder — deferred)
```

### Justifications

- `DealDetail` wrapper was rejected by the user — `DealsPage` owns `editMode`/selected-id/save-cancel-new directly; `DealView` and `DealEditForm` are direct siblings switched via `@if` in `DealsPage`'s template.
- `StageBadge` kept feature-local (per user decision) even though visually reusable — no second consumer exists yet in this codebase (duplication tolerated until the 3rd occurrence, per repo convention).
- No separate `DealFilter` component — filter input+icon is inline in `DealsPage`'s template (user decision; small enough per "prefer inline templates for small components").
- Tasks (`TaskList`/`TaskEditList`) are `🚧 placeholders` — user asked to defer that scope; no internal structure proposed to avoid guessing.
- No separate "New Deal" component — it's a header button in `DealsPage` that sets `editMode = true` with an empty deal.

## Final file structure

```
src/app/features/deals/
├── deals.routes.ts                     # routes: '' and ':id' → DealsPage
│
├── pages/
│   └── deals-page/
│       ├── deals-page.ts
│       └── deals-page.html             # separate template — layout is non-trivial (list + view/edit panel)
│
├── components/
│   ├── deal-list/
│   │   └── deal-list.ts
│   ├── deal-list-item/
│   │   └── deal-list-item.ts
│   ├── stage-badge/
│   │   └── stage-badge.ts
│   ├── deal-view/
│   │   └── deal-view.ts
│   ├── deal-edit-form/
│   │   └── deal-edit-form.ts
│   └── 🚧 tasks/                        # placeholder — TaskList/TaskEditList land here later
│
├── data/
│   └── deals-api.ts                    # resource()-based service; stub/fake search
│
└── models/
    └── deal.model.ts
```

### Justifications

- No `state/` folder — `filterText`, `editMode`, `selectedId`/`selectedDeal` all live as signals directly on `DealsPage`; nothing outside the page tree consumes them, so extracting a store now would be premature.
- `deals-page.html` as a separate file, breaking the "prefer inline templates for small components" rule — the page composes list + view/edit panel and is not small.
- `deals-api.ts` lives in `data/`, not `core/services/` — the fake/stub search rule is specific to deals, not a shared app-wide policy (per `docs/Planowanie architektury.md` decision table).

## Deferred / placeholder items

- `🚧 TaskList` (view mode: checkboxes, add-task input, "Archive completed" link)
- `🚧 TaskEditList` (edit mode: inline title + priority rows)
- Both left unspecced per user instruction ("defer tasks features"); to be planned in a follow-up run of this skill once ready.

## Status

Plan accepted by user. Not yet implemented — no files scaffolded in this run.
