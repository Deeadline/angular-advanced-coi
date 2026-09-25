# Plan: `contacts` feature — search list + detail page

Date: 2026-09-25

## Input summary

- Feature name: `contacts`
- No pre-existing `features/contacts/` directory — brand-new feature (repo already has `features/deals` as a precedent to mirror).
- Spec provided as three mockups:
  - **Contacts search page**: header "Contacts", search bar (name/email/company) + Search button, "Advanced Search" toggle link, a grid of contact cards (avatar/photo or initials fallback, name, company, email, status chip: `customer`/`lead`/`prospect`/`churned`).
  - **Advanced Search (expanded)**: same page, panel with Company / Status (select) / Email fields, a dynamic Field/Value row + "Add Filter" link, and Clear All / Apply Filters buttons.
  - **Contact detail page**: "Back to search" link, a contact info card (avatar, name, status chip, company, email, phone, created date, status, notes), a "Related Deals" card (deal title/description, value, stage chip), and a "Related Tasks" card (title, due date, priority chip, strikethrough when done).
- Backend reality check (`server/src/routes/contacts.ts`, `server/src/types.ts`): `GET /contacts?q=&offset=&limit=` only supports a single free-text `q` param — no company/status/email/dynamic-field filtering, and no contact-scoped endpoint for related deals/tasks.

## Clarified decisions

| Question | Decision |
|---|---|
| Pages in scope | Contacts search page + Contact detail page only — read-only, no create/edit contact form for now |
| Advanced Search placement | Same page as the search list, toggled panel (not a separate route) |
| Advanced Search wiring | 🚧 UI-only placeholder — not wired to real filtering (backend doesn't support it; client-side wiring deferred) |
| Dynamic Field/Value filter fields | Fixed set for later wiring: `firstName`, `lastName`, `phone`, `notes`, `createdAt` (beyond the fixed Company/Status/Email fields) |
| Related Deals / Related Tasks source | 🚧 Static placeholder mock data — no HTTP calls (no contact-scoped backend endpoint exists; avoids a features→features dependency into `deals`) |
| Related deal navigation | Read-only display for now — no navigation to `/deals/:id` |
| Advanced-search panel / related cards structure | Inlined as template blocks (not separate Angular components) — `ContactAdvancedSearchPanel` markup lives inside `ContactSearchForm`; related-deal/related-task blocks live inside `ContactDetailPage` |
| Mock data files | Split: `mock-contacts.ts` (real `MOCK_CONTACTS`) vs `mock-related.ts` (🚧 placeholder-only related deals/tasks) |
| `contacts-api.ts` | Implements real HTTP methods (`GET /contacts`, `GET /contacts/:contactId`), mirroring `deals/data/deals-api.ts`'s pattern |

## Final component hierarchy

```
ContactsSearchPage                          (routed: '' — smart: contactsResource via resource()/rxResource,
│                                             filterText signal; owns results state only)
│
├── ContactSearchForm                       (dumb — owns its own advancedOpen UI-state signal;
│   │                                        emits (search) with query text; query input + Search
│   │                                        button + "Advanced Search" toggle)
│   └── 🚧 [inline] advanced-search panel   (placeholder markup inside ContactSearchForm's template —
│                                             Company / Status / Email + dynamic Field/Value rows,
│                                             Add Filter / Clear All / Apply Filters; not wired)
│
└── ContactCard  *N                         (dumb — one tile per contact; output: select-ish via routerLink)
    ├── Avatar                              (dumb, shared/ui — photo w/ initials fallback)
    └── ContactStatusBadge                  (dumb — status→chip color, feature-local)

ContactDetailPage                           (routed: ':id' — smart: contact resource() by route id)
├── ContactDetailCard                       (dumb — full info panel)
│   ├── Avatar                              (reused shared/ui instance)
│   └── ContactStatusBadge                  (reused instance)
├── 🚧 [inline] related-deal blocks         (placeholder markup inside ContactDetailPage's template —
│                                             static mock data, read-only, no navigation)
└── 🚧 [inline] related-task blocks         (placeholder markup inside ContactDetailPage's template —
                                              static mock data, read-only)
```

### Justifications

- Search input + "Advanced Search" toggle are grouped into a single `ContactSearchForm` component (owns "how to search" as one unit) rather than living inline in `ContactsSearchPage`, per explicit feedback — keeps the page's responsibility limited to owning results state.
- `ContactStatusBadge` stays feature-local (`components/`), not `shared/ui` — it's only the 2nd similar badge in the repo (after deals' `StageBadge`); repo convention promotes to `shared/` only after a 3rd repetition.
- `Avatar` goes to `shared/ui/` — purely visual, no business logic, generic photo/initials-fallback pattern with no feature-specific rules attached (reużywalność criterion), unlike `ContactStatusBadge` which encodes feature-specific status semantics.
- Advanced-search panel and related-deal/related-task UI are inlined as template blocks, not separate components — they're `🚧` placeholders with no reuse or independent behavior yet; extracting components for them now would be premature abstraction.
- Related Deals/Related Tasks use static placeholder data instead of real HTTP calls — no contact-scoped backend endpoint exists, and calling into `features/deals` directly would violate the features-must-not-depend-on-each-other rule. Revisit (either a `core/` shared query or a real contacts-scoped endpoint) once this becomes a real requirement.

## Final file structure

```
src/app/features/contacts/
  contacts.routes.ts                         # '' → ContactsSearchPage, ':id' → ContactDetailPage
  pages/
    contacts-search-page/
      contacts-search-page.ts
      contacts-search-page.html
    contact-detail-page/
      contact-detail-page.ts
      contact-detail-page.html               # 🚧 related-deal / related-task blocks inlined here (static mock data)
  components/
    contact-search-form/
      contact-search-form.ts                 # owns advancedOpen state, emits (search) query text
      contact-search-form.html               # 🚧 advanced-search panel markup inlined here (not wired)
    contact-card/
      contact-card.ts
    contact-status-badge/
      contact-status-badge.ts                # mirrors deals/components/stage-badge
    contact-detail-card/
      contact-detail-card.ts
  data/
    contacts-api.ts                           # real HTTP methods (GET /contacts, GET /contacts/:contactId), mirrors deals/data/deals-api.ts
    contact.mapper.ts                         # ApiContact → domain Contact, mirrors deal.mapper.ts
    mock-contacts.ts                          # MOCK_CONTACTS (real resource default value)
    mock-related.ts                           # 🚧 MOCK_RELATED_DEALS / MOCK_RELATED_TASKS — placeholder-only
  models/
    contact.model.ts                          # Contact, ContactStatus + 🚧 RelatedDeal/RelatedTask shapes

src/app/shared/ui/
  avatar/
    avatar.ts                                 # generic photo+initials-fallback, used by ContactCard & ContactDetailCard
```

## 🚧 Placeholders left for later

- Advanced Search filtering logic (client-side or backend) — panel is UI-only for now.
- Related Deals / Related Tasks — static mock data only; no contact-scoped backend endpoint or cross-feature data access wired.
- Navigation from a related deal card to `/deals/:id`.
- Create/edit contact page (out of scope for this pass).

## Implementation

No files were scaffolded in this planning run. To implement, start a new request, e.g.:

> implement the plan in `docs/planning-sessions/2026-09-25-contacts-search-detail.md`
