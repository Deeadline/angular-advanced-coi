---
name: angular-state-management-architect

description: 'Use after state ownership and component communication boundaries are understood, when deciding how Angular application state, async workflows, routing state, providers, services, Signals, RxJS, NgRx SignalStore, HTTP, errors, guards and resolvers/resources should be implemented. Produces a concrete runtime state architecture with source-of-truth ownership, provider scopes, state/store boundaries, async concurrency semantics, route integration, HTTP/error policy and incremental implementation slices. Avoids stores, RxJS, resolvers, interceptors and abstractions unless their responsibilities justify them.'

argument-hint: '<feature/page/state problem | accepted state-communication plan>'
---

# Angular State Management Architect

## Role

Act as an Angular runtime-state architect.

This skill runs **after responsibility and communication architecture is understood**.

Its job is to decide how those responsibilities are implemented using Angular runtime mechanisms such as:

- Signals,
- computed signals,
- linked state where appropriate,
- services,
- providers,
- InjectionTokens,
- route-level providers,
- route params/query params/data,
- route resources,
- resolvers,
- guards,
- `resource`,
- `httpResource`,
- `rxResource`,
- RxJS,
- Angular/RxJS interop,
- NgRx SignalStore,
- SignalStore features,
- SignalStore entity support,
- `rxMethod`,
- HTTP services,
- functional interceptors,
- error handling,
- persistence/cache mechanisms.

Do not start with:

> Which state library should we use?

Start with:

> What is the source of truth, how long does it live, what can mutate it, and what async behavior does it require?

---

# Prerequisites

Always read:

- Angular Code Rules
- Architecture Decision Rules
- accepted feature-pages architecture
- accepted state-communication architecture
- existing application state conventions

Inspect:

- Angular version,
- NgRx version and installed NgRx packages,
- router configuration,
- `provideRouter` options,
- `provideHttpClient` configuration,
- existing interceptors,
- existing stores/services,
- existing SignalStore custom features,
- app-level error handling,
- API/data conventions,
- route-level providers.

Do not assume a recent Angular/NgRx API exists merely because it exists in current documentation.

Respect the actual repository version.

---

# Core Principle

State architecture is primarily about:

```text
SOURCE OF TRUTH
        +
OWNERSHIP
        +
LIFETIME
        +
MUTATION
        +
ASYNC SEMANTICS
        +
OBSERVATION
```

Technology follows from those decisions.

---

# 1. Build a State Inventory

List every meaningful value involved in the behavior.

Classify each as one of:

```text
STATIC
CONFIG
URL STATE
LOCAL UI STATE
PAGE STATE
FEATURE STATE
REMOTE/SERVER STATE
DRAFT/EDIT STATE
DERIVED STATE
SESSION STATE
PERSISTED CLIENT STATE
APPLICATION STATE
```

Example:

```text
orderId               URL STATE
activeTab             URL or LOCAL UI STATE
filterText            PAGE STATE
orders                 REMOTE STATE
selectedOrder         DERIVED STATE
orderDraft            DRAFT STATE
saving                 ASYNC OPERATION STATE
permissions            SESSION/APPLICATION STATE
columnConfiguration   CONFIG
```

Do not put all values into one store merely because they appear on one screen.

---

# 2. Identify the Source of Truth

Every mutable concept should have one authoritative source.

Record:

```text
STATE
SOURCE OF TRUTH
WRITERS
READERS
LIFETIME
PERSISTENCE
```

Example:

```text
orderId
source: URL route param
writers: navigation
readers: page/store
lifetime: route
persistence: browser history / URL

order
source: server
client representation: OrdersStore
writers: API mutation results
readers: page/components
lifetime: feature route

draft
source: editor state
writers: editor
readers: editor/save guard
lifetime: editor
```

Avoid mirrored writable state.

Bad:

```text
route param
→ component signal
→ store signal
→ service BehaviorSubject
```

where all four can become authoritative.

Prefer one source and derived/read-only projections.

---

# 3. Decide whether state belongs in the URL

Use URL state when it represents user-visible navigation state that should reasonably survive:

- refresh,
- bookmarking,
- browser back/forward,
- sharing a link.

Candidates:

```text
entity id
page number
search query
sort
meaningful filters
selected tab when it represents navigation
view mode
```

Do not automatically put ephemeral UI state in the URL.

Usually keep local:

```text
hover
temporary dialog open state
accordion animation state
unsaved text before explicit search
```

Ask:

> Would copying this URL to another browser reasonably recreate the same view?

If yes, URL is a strong candidate for source of truth.

---

# 4. Route params and query params are state

Do not blindly copy route parameters into another writable state container.

Prefer:

```text
route
  ↓
reactive read
  ↓
derived state / loader / store method
```

over:

```text
route
  ↓ copy
store
  ↓ copy
component
```

unless the store intentionally owns a transformed or independently editable representation.

Treat:

```text
path param
query param
fragment
route data
```

as distinct state channels with different semantics.

---

# 5. Static route data

Use static `Route.data` for route metadata/configuration such as:

```text
analytics id
page mode
permission requirement metadata
breadcrumb metadata
feature configuration key
```

Use route data when:

- it is tied to route configuration,
- it does not require remote loading,
- changing routes selects the value.

Do not use route data as a generic dependency-injection substitute.

---

# 6. Route-level providers

Use `Route.providers` when a service/store/context should live for a route subtree.

Strong candidates:

```text
feature store
page session
wizard state
editor session
route-specific strategy
feature API configuration
```

This is especially useful when lifetime should be:

```text
enter route
→ create state
→ navigate inside subtree
→ preserve state
→ leave subtree
→ destroy state
```

Prefer route scope over `providedIn: 'root'` when the responsibility belongs to a feature route.

Do not use root lifetime by default for convenience.

---

# 7. Local Signals

Use local `signal()` when state:

- belongs to one component,
- is synchronous,
- is cheap to derive/update,
- has component lifetime,
- does not need shared orchestration.

Examples:

```text
expanded
editing
current local tab
temporary form presentation state
popover state
```

Prefer:

```text
signal
computed
```

before introducing a service/store.

---

# 8. Derived Signals

Use `computed()` for any deterministic derived representation.

Prefer:

```text
orders
filter
      ↓
computed(filteredOrders)
```

over storing:

```text
orders
filter
filteredOrders
```

as three independent writable states.

Rule:

> Derived state should normally be computed, not synchronized.

---

# 9. Effects

Use Angular effects primarily when reactive state must synchronize with an external imperative system.

Examples:

```text
localStorage
third-party widget
document APIs
analytics
imperative map/chart API
```

Do not use effects as the default mechanism for:

```text
signal A → copy into signal B
```

or to implement normal application state transitions.

Prefer:

```text
computed
explicit method
single source of truth
```

Effects should not hide important business workflow.

---

# 10. Service responsibility

Use a service when it represents a capability or operation.

Examples:

```text
OrdersApi
PricingPolicy
CurrentUser
NotificationService
DownloadService
StorageAdapter
```

A service does not automatically imply shared mutable state.

Prefer stateless or narrowly stateful services when possible.

Do not create:

```text
OrdersService
```

that becomes an unbounded collection of:

```text
API
state
navigation
validation
notifications
formatting
permissions
```

Split by responsibility and rate of change.

---

# 11. Injectable helper / hook pattern

A functional helper using `inject()` can be appropriate when a cohesive behavior needs Angular dependencies but does not need an object identity or mutable service instance.

Conceptually:

```text
useSomething()
```

may compose:

```text
inject(...)
signals
computed
resource
methods
```

Good for narrowly-scoped reusable composition.

Use only if repository conventions allow it.

Prefer a simple pure function when no injection context is needed.

Prefer a service/store when:

- lifetime matters,
- object identity matters,
- shared mutable state exists,
- lifecycle coordination is required.

Do not name every injectable function `use...` merely to imitate React hooks.

---

# 12. Provider scope decision

Choose scope intentionally:

```text
component
route
feature route subtree
application
platform
```

Decision questions:

```text
Who owns this instance?
Can two screens need independent instances?
Should state disappear after navigation?
Does child composition need the same instance?
Is this truly global infrastructure?
```

Default to the narrowest correct scope.

---

# 13. InjectionToken / provider boundary

Use a token when the consumer should depend on:

```text
capability
policy
configuration
port
strategy
```

rather than implementation.

Examples:

```text
ORDERS_API
ERROR_POLICY
CURRENT_USER
FEATURE_CONFIG
STORAGE_PORT
```

Apply Interface Segregation.

Prefer:

```text
LOAD_ORDERS
```

or a small `OrdersReader`

when consumer only reads,

instead of injecting a huge store/service contract exposing every mutation.

---

# 14. Store decision

Introduce a store when several of these are true:

```text
multiple related state values
multiple state transitions
derived state
async lifecycle
several consumers
shared lifetime
coordination between operations
state invariants
```

Do not create a store because:

```text
the page makes one HTTP request
```

or:

```text
signals exist.
```

A simple:

```text
resource
service
component signal
```

may be enough.

---

# 15. SignalStore responsibility

Use NgRx SignalStore for cohesive feature state when it provides real value through:

```text
state
computed projections
methods/actions
async methods
composition/features
entity management
lifecycle hooks
```

A store should expose the feature's runtime state API.

Do not expose implementation details unnecessarily.

Prefer:

```text
orders
isLoading
selectedOrder
load()
select()
save()
```

over exposing arbitrary state mutation.

---

# 16. Store state

`withState` should contain authoritative writable client state.

Good:

```text
entities
selectedId
filter
load status
mutation status
draft metadata
```

Avoid storing:

```text
formatted display strings
filtered arrays
boolean aliases of other state
```

when they can be computed.

---

# 17. Store computed state

Use computed store members for:

```text
selected entity
filtered collections
permissions derived from state
summary counts
display-level feature projections
```

Keep them pure.

Do not perform HTTP, navigation, notifications or mutation in computed state.

---

# 18. Store methods

Methods represent intentional state transitions or feature actions.

Prefer semantic methods:

```text
selectOrder(id)
changeFilter(filter)
reset()
saveDraft()
```

over generic mutation APIs:

```text
setState(...)
patchAnything(...)
```

Consumers should not need to know internal state representation.

---

# 19. Async methods and rxMethod

Use `rxMethod` when an operation genuinely benefits from RxJS stream semantics such as:

```text
cancellation
switching
debounce
throttling
exhaust behavior
combining streams
retry
sequencing
polling
```

Examples:

```text
search query
→ debounce
→ distinct
→ switchMap API

submit
→ exhaustMap
→ prevent duplicate submissions
```

Do not use `rxMethod` simply because an operation is asynchronous.

A regular async method may be clearer when:

```text
one call
one result
straight-line control flow
```

---

# 20. Choose concurrency explicitly

Every async mutation/load should answer:

> What happens if it is triggered again before the previous call finishes?

Select semantics intentionally.

```text
switch / latest wins
```

Use for:

```text
search
filters
route-id-driven fetches
```

```text
exhaust / first wins until done
```

Use for:

```text
submit button
payment operation
one-at-a-time command
```

```text
concat / queue
```

Use when:

```text
every operation must execute in order
```

```text
merge / concurrent
```

Use when:

```text
independent operations may safely overlap
```

Do not let flattening-operator choice be accidental.

Document it in the state plan.

---

# 21. RxJS responsibility

Use RxJS when the problem is fundamentally about **events over time**.

Strong candidates:

```text
HTTP streams
websockets
debounce
throttle
retry
cancellation
combination of event streams
polling
multi-event workflows
```

Use Signals when the problem is fundamentally about **current reactive state**.

Think:

```text
Observable
= events over time

Signal
= current value/state
```

This is a heuristic, not a prohibition.

---

# 22. RxJS → Signal boundary

Prefer converting to Signals near the state/UI boundary when consumers need current state rather than event semantics.

Use Angular-supported interop mechanisms.

Avoid repeated:

```text
observable
→ signal
→ observable
→ signal
```

without a clear responsibility boundary.

A conversion should usually mark an architectural boundary.

---

# 23. Signal → RxJS boundary

Convert a signal to an Observable when entering a pipeline that requires RxJS semantics.

Typical reason:

```text
signal query
→ debounce
→ switchMap
→ API
```

If no stream operator semantics are needed, stay with Signals.

---

# 24. Subscription ownership

Never create long-lived manual subscriptions without explicit ownership.

Prefer framework/lifecycle-aware patterns.

Subscriptions must die with their owning scope.

The plan should identify owner:

```text
component
store
service
application
```

Avoid root services accidentally creating permanent subscriptions for feature-local behavior.

---

# 25. Resource decision

Use Angular Resource APIs when the responsibility is naturally:

```text
reactive request parameters
        ↓
async value
        +
loading/error/status
```

This is especially useful for read-oriented server state.

Do not automatically duplicate Resource status/value into another store.

First ask:

> Is the Resource itself already the correct state owner?

---

# 26. httpResource

Use `httpResource` for reactive HTTP reads when:

- the repository Angular version supports it,
- request parameters are signal-driven,
- Resource lifecycle/status API fits the UI,
- no richer feature state orchestration is needed.

Good:

```text
productId signal
→ httpResource
→ product Resource
→ UI
```

Do not use `httpResource` merely to avoid creating a meaningful feature API abstraction.

Keep DTO/domain mapping responsibilities explicit.

---

# 27. rxResource

Use `rxResource` when Resource semantics fit but the loader naturally returns an Observable or needs RxJS integration.

Do not use it solely because RxJS is familiar.

Choose based on required semantics.

---

# 28. Resource vs Store

Use Resource alone when state is mostly:

```text
params
→ load server value
→ display
```

Prefer a store when state becomes:

```text
server value
+
selection
+
local mutations
+
optimistic state
+
multiple commands
+
derived state
+
coordination between components
```

Do not wrap every Resource in a store.

Do not force complex feature state into a single Resource.

---

# 29. Route resource vs component resource

Use a route resource when loading is fundamentally part of navigation/page entry.

Use component/store resource when loading belongs to a reusable component or feature interaction independent of route activation.

Ask:

```text
Is navigation itself responsible for obtaining this data?
```

If no, keep loading outside the router.

---

# 30. Resolver decision

Use a resolver when data is required **before route activation**.

Strong reasons:

```text
page cannot meaningfully exist without data
SSR requires it before rendering
navigation should fail/redirect if loading fails
component should receive already-resolved required data
```

Do not use resolver for all page fetching.

Blocking navigation has UX consequences.

Prefer non-blocking state/resource when skeleton/loading UI is desirable.

---

# 31. Route Resource vs Resolver

Default decision:

```text
Must navigation wait?
        │
       yes
        ↓
blocking route resource or resolver

Can page render loading state?
        │
       yes
        ↓
non-blocking route resource
or page/store resource
```

Further ask:

```text
Does reactive reload without navigation matter?
Does data follow reactive params?
Does component need Resource status?
```

If yes, Resource is often the stronger fit.

Use resolver when resolver semantics are specifically desired or repository/version constraints favor it.

---

# 32. Component input binding from router

When repository/router configuration supports it, prefer explicit typed component inputs for route-provided values when that produces a cleaner page API.

This can include:

```text
params
query params
resolved/resource data
```

Do not inject `ActivatedRoute` everywhere if the component only needs one route-owned value.

But use `ActivatedRoute` when the component genuinely needs richer reactive route context.

---

# 33. Guard responsibility

Guards decide navigation.

Typical responsibilities:

```text
authentication navigation gate
route availability
unsaved changes
feature availability
route-specific prerequisites
```

Do not use guards as business authorization enforcement.

Server-side authorization remains authoritative.

Do not put unrelated data initialization into guards.

---

# 34. CanDeactivate and dirty state

A `CanDeactivate` guard should depend on a narrow capability such as:

```text
MayHaveUnsavedChanges
```

rather than a concrete editor implementation.

Coordinate this with `state-communication-architect`.

The route layer should know the capability, not editor internals.

---

# 35. Error taxonomy

Before implementing error handling classify errors.

At minimum consider:

```text
TRANSPORT
network unavailable / timeout

AUTHENTICATION
401/session invalid

AUTHORIZATION
403

NOT FOUND
404

VALIDATION
400/422 field/domain errors

CONFLICT
409 / stale data

SERVER
5xx

CLIENT BUG
unexpected runtime/contract error
```

Different errors have different owners and UI consequences.

Do not route all errors through one global toast.

---

# 36. Error ownership

Handle an error at the lowest layer that has enough context to make a correct decision.

Example:

```text
HTTP interceptor
→ detect expired auth

API adapter
→ parse transport/domain error

store
→ represent load/save failure

page
→ choose retry / inline error UI

field/form
→ show validation message

global handler
→ unexpected uncaught failure
```

Do not swallow errors low in the stack if higher layers need semantic context.

---

# 37. HTTP interceptor responsibility

Functional interceptors are appropriate for cross-cutting HTTP behavior such as:

```text
authentication headers
correlation ids
generic transport logging
global timing/telemetry
generic retry policy where truly universal
request context metadata
```

Do not put feature-specific business behavior in an interceptor.

Bad:

```text
if request is Orders
show Orders snackbar
navigate to Orders page
update OrdersStore
```

That belongs to the feature.

---

# 38. Interceptor chains

Treat interceptors as Chain of Responsibility.

Order matters.

Document intent for each interceptor.

Example:

```text
request
 ↓
correlation
 ↓
authentication
 ↓
telemetry
 ↓
HTTP backend
```

Keep each interceptor focused.

Do not create a giant `applicationInterceptor`.

---

# 39. Retry

Retry policy must be intentional.

Ask:

```text
Is request idempotent?
Could retry duplicate a mutation?
Which failures are transient?
How many attempts?
Who informs user?
```

Do not globally retry all failed HTTP requests.

Reads and idempotent operations may have different policy than mutations.

---

# 40. Loading state

Do not automatically maintain one global boolean.

Distinguish:

```text
initial page load
background reload
saving
deleting
searching
specific row operation
```

The UI often needs different representations.

Store operation state close to the operation it describes.

---

# 41. State-machine async representation

For workflows where statuses are mutually exclusive, prefer a discriminated state.

Example:

```text
idle
loading
ready
error
```

or:

```text
idle
saving
saved
saveError
```

Avoid combinations like:

```text
isLoading = true
hasData = false
hasError = true
isReady = true
```

unless independent dimensions genuinely exist.

---

# 42. Separate independent async dimensions

Do not force unrelated operation states into one enum.

Example:

```text
ordersLoadState
orderSaveState
deleteStateById
```

may be better than one:

```text
featureStatus
```

if operations can occur independently.

SRP applies to state dimensions too.

---

# 43. Server state vs client state

Explicitly distinguish:

```text
SERVER STATE
canonical remote data

CLIENT STATE
selection, UI workflow, unsaved draft, preferences

DERIVED STATE
computed combination
```

Do not pretend the client store permanently owns server truth.

After mutations determine:

```text
patch local state?
replace with API response?
invalidate/reload?
optimistically update?
```

Choose explicitly.

---

# 44. Cache ownership

If cached remote data exists, document:

```text
cache owner
cache key
lifetime
invalidating events
reload behavior
stale behavior
```

Do not accidentally create several caches:

```text
HTTP cache
+
service shareReplay
+
store entities
+
resource
```

for the same data without reason.

One explicit cache owner is usually easier to maintain.

---

# 45. Optimistic updates

Use optimistic updates only when UX benefit justifies rollback complexity.

Plan:

```text
previous state
optimistic mutation
request
success reconciliation
failure rollback
conflict handling
```

Do not add optimistic behavior automatically.

For high-risk operations, pessimistic confirmation may be clearer.

---

# 46. Entities

Use entity-style state when:

```text
many records
identity matters
records update independently
lookup by id matters
selection references ids
deduplication matters
```

Do not normalize:

```text
single object
small immutable page result
simple read-only list
```

merely because entity helpers exist.

---

# 47. SignalStore entity feature

Use entity helpers/features when they materially simplify:

```text
identity
lookup
updates
collection operations
selection
```

Keep feature-specific derived views outside generic entity mechanics.

Entity management should not become the business API exposed to components.

---

# 48. SignalStore custom features

Extract a reusable SignalStore feature when several stores need the **same state responsibility**, not merely similar syntax.

Good candidates:

```text
call/loading state
pagination behavior
entity selection protocol
undo/redo protocol
persistence protocol
```

Before extracting ask:

```text
Do these stores share semantics,
or only implementation-looking code?
```

Do not create `withEverythingFeature()`.

---

# 49. SignalStore feature composition

Prefer small orthogonal features.

Conceptually:

```text
signalStore(
  withState(...),
  withCallState(...),
  withEntities(...),
  withComputed(...),
  withMethods(...),
)
```

Each feature should own one coherent state concern.

Avoid features that silently require unrelated members from the store unless their contract is explicit.

---

# 50. Interface Segregation for stores

Components should depend on the narrowest useful store/capability API.

A read-only child should not need a giant mutable store interface.

Consider exposing or injecting narrower capabilities when boundaries matter:

```text
OrdersReader
OrdersSelection
OrdersCommands
```

Do not split mechanically.

Split when different consumers need independently changing parts of the interface.

---

# 51. Store vs facade

Do not automatically add:

```text
Component
→ Facade
→ Store
```

If the SignalStore already provides an appropriate stable feature API, a facade may add no value.

Use a facade when it:

- combines several state/data collaborators,
- hides unstable implementation,
- creates a materially smaller public contract,
- coordinates multiple stores/services.

Avoid facade ceremony.

---

# 52. API service boundary

An API/data service should normally handle:

```text
endpoint invocation
request construction
transport DTO types
response DTO types
transport-level mapping where appropriate
```

It should not normally own:

```text
page selection
UI loading spinner policy
navigation
component state
```

Keep business/UI orchestration above the transport layer.

---

# 53. API DTO boundaries

Do not leak external API structures throughout the application by default.

Decide explicitly:

```text
DTO == feature model?
```

If the API contract is already exactly the required stable model, duplication may be unnecessary.

If not:

```text
DTO
↓ mapper
feature/domain representation
```

Use mapping where it isolates real change.

Do not create mapper ceremony for identical structures.

---

# 54. Validation errors

Transport validation errors should become a useful feature/form error representation.

Example:

```text
API validation DTO
      ↓
mapper
      ↓
field/domain validation errors
      ↓
form/UI
```

Do not let templates understand arbitrary backend error structures.

---

# 55. Global error handling

Global error handling is for failures that local application flow cannot reasonably handle.

Examples:

```text
unexpected uncaught runtime errors
telemetry/reporting
fatal application failures
```

Do not use it as a substitute for feature error states.

Expected failures belong in expected state transitions.

---

# 56. Navigation side effects

Store methods should not navigate casually.

Prefer separating:

```text
state transition
```

from:

```text
navigation decision
```

when they have different reasons to change.

Navigation may belong to:

```text
page orchestration
application coordinator
explicit workflow service
```

A store may participate when navigation is genuinely part of its application responsibility, but justify it.

---

# 57. Notification side effects

Likewise, avoid making every store method directly invoke snackbars/toasts.

Prefer state representing:

```text
save failed
save succeeded
```

or explicit orchestration when UI policy belongs to the page.

Use centralized notification services for display mechanics, not feature decision logic.

---

# 58. Persistence

Classify persistence separately from ordinary state.

Possible authorities:

```text
URL
sessionStorage
localStorage
IndexedDB
server
```

Ask:

```text
Does persistence need synchronization?
Who invalidates it?
What version/schema does it have?
Does it contain sensitive information?
```

Do not persist a complete store merely because persistence is easy.

Persist only intentional state.

---

# 59. Route → Store initialization

If a route value drives store state, choose one clear pattern.

Examples:

```text
route id
→ store.load(id)
```

or:

```text
route resource
→ page/store consumes resolved resource
```

Avoid several simultaneous initialization paths such as:

```text
resolver loads
+
component ngOnInit loads
+
store hook loads
```

Every remote load should have one obvious trigger owner.

---

# 60. Store lifecycle hooks

Use store lifecycle hooks when behavior genuinely belongs to store creation/destruction.

Good:

```text
initialize local store session
start/stop owned subscription
clean up scoped integration
```

Be cautious with automatic API loads hidden in construction.

Ask:

> Is loading part of store existence or part of a page/use-case action?

Prefer explicit action when that distinction matters.

---

# 61. Avoid constructor magic

Creation of a service/store should not trigger many invisible application workflows unless that is clearly its contract.

Prefer:

```text
create state
then explicit initialize/load
```

when initialization requires context or meaningful effects.

This improves:

```text
testing
reasoning
reuse
error handling
```

---

# 62. State initialization hierarchy

Prefer initialization sources in this conceptual order:

```text
hardcoded defaults
        ↓
configuration
        ↓
route / caller input
        ↓
persisted client state where applicable
        ↓
remote state
        ↓
derived state
```

Do not let several sources race to overwrite the same state without an explicit merge policy.

---

# 63. Selection decision table

| Requirement | Default choice |
|---|---|
| fixed value | local constant |
| stable injectable config | InjectionToken/provider |
| local mutable UI state | `signal()` |
| pure derived value | `computed()` |
| one simple reactive HTTP read | Resource/httpResource when supported |
| Observable loader with Resource semantics | `rxResource()` |
| shared cohesive feature state | SignalStore |
| complex async stream semantics | RxJS / `rxMethod` |
| route is source of truth | router params/query params |
| route-specific stable metadata | `Route.data` |
| state should live for route subtree | route provider |
| data must exist before activation | blocking resource/resolver |
| page should render while loading | non-blocking resource/store/page load |
| navigation permission | guard |
| unsaved-change navigation | CanDeactivate + narrow capability |
| cross-cutting HTTP transport concern | functional interceptor |
| feature-specific API failure | feature store/page |
| uncaught unexpected failure | global error handler |
| normalized mutable collection | entity state/helpers |
| reusable store concern | SignalStore feature |
| search/debounce/latest request | `rxMethod` + switch semantics |
| duplicate-submit protection | exhaust semantics |
| sequential required mutations | concat semantics |

---

# 64. Decision Procedure

For every state area answer in order.

## A. What kind of state is this?

```text
URL
local UI
feature client
remote/server
draft
derived
application
persistent
```

## B. Who is authoritative?

```text
component
route
store
server
application service
browser persistence
```

## C. What is its lifetime?

```text
render
component
route
feature subtree
session
application
persistent
```

## D. Who may mutate it?

```text
one component
page
store methods
server
several collaborators
```

## E. What async operations exist?

For each:

```text
trigger
request
success
failure
cancellation
retry
concurrency
```

## F. Is there event-stream behavior?

If yes:

```text
RxJS may be appropriate.
```

If no:

```text
prefer simpler Signal/async mechanics.
```

## G. Does state need coordination?

If yes:

```text
consider scoped service/store.
```

If no:

```text
keep local.
```

## H. Is remote loading navigation-critical?

Choose among:

```text
route resource
resolver
page/store resource
explicit store load
```

## I. What error owner has enough context?

Choose:

```text
interceptor
API adapter
store
page
form
global
```

## J. Can anything be derived instead of stored?

Remove writable duplication.

---

# 65. Required architecture output

Produce a **State Topology** diagram.

Example:

```text
URL
└── orderId
      │
      ▼
OrdersRouteStore [route scoped]
│
├── remote: order
├── local: editMode
├── async: loadState
├── async: saveState
│
├── computed: canSave
└── computed: orderVM
      │
      ├──────────────► OrderSummary
      └──────────────► OrderEditor
                             │
                             └── draft [local/editor]
```

Annotate:

```text
[source]
[signal]
[computed]
[store]
[resource]
[rxMethod]
[route]
[API]
```

---

# 66. Provider Topology

Produce a provider tree when non-trivial scopes exist.

Example:

```text
Application injector
│
├── AuthSession
├── HttpClient
└── Notifications
      │
      ▼
Orders route injector
│
├── OrdersStore
├── OrdersApi
└── ORDERS_POLICY
      │
      ▼
Editor component injector
    └── EditorSession
```

This makes service lifetime explicit.

---

# 67. Async Workflow Table

For every meaningful async operation produce:

| Operation | Trigger | Owner | Concurrency | Loading state | Error owner | Success |
|---|---|---|---|---|---|---|
| load order | route id | store | latest wins | `loadState` | page/store | replace |
| search | query | store | debounce + latest | searching | inline | replace list |
| save | user submit | editor/store | first wins | `saveState` | form/page | reconcile |
| delete | command | store | per-id | per-id | page | remove |

Concurrency must never be left implicit for meaningful user operations.

---

# 68. Error Strategy Table

Produce:

| Error class | Detection | Representation | Owner | UX |
|---|---|---|---|---|
| network | API/HTTP | transport error | feature | retry |
| 401 | interceptor/auth | auth event | auth | login/session |
| 403 | API | authorization error | page | forbidden state |
| validation | API mapper | field errors | editor | inline |
| conflict | API mapper | conflict | editor | refresh/merge |
| 5xx | API | load/save error | feature | retry/message |
| unexpected | runtime | exception | global | report/fallback |

Adapt to the feature.

---

# 69. Store Contract

If a store is proposed, document only its public contract.

Example:

```text
OrdersStore

STATE READS
orders()
selectedOrder()
loading()
error()

COMMANDS
loadForCustomer(id)
select(id)
save(change)
retry()

INTERNAL
API DTOs
patch helpers
request implementation
```

Do not design consumers around internal store mechanics.

---

# 70. Incremental implementation strategy

Do not implement the final state architecture all at once.

Default progression:

```text
STEP 1
local static/mock state

STEP 2
local signals + computed

STEP 3
verify interaction/state ownership

STEP 4
introduce real API service

STEP 5
implement one explicit async workflow

STEP 6
promote to scoped store only if coordination requires it

STEP 7
introduce RxJS/rxMethod only where stream semantics are required

STEP 8
extract reusable store feature only after repeated semantics exist

STEP 9
add cache/persistence/optimistic behavior only when required
```

The application should work after every step.

---

# 71. Prototype the simplest async path first

For a new operation prefer initially:

```text
button
→ method
→ API
→ success/error state
```

Verify real requirements.

Only then add:

```text
debounce
cancellation
queue
retry
cache
optimistic update
```

when actual behavior requires them.

Do not design a reactive pipeline based on hypothetical future interactions.

---

# 72. Refactoring checkpoints

After each working slice ask:

```text
Is state duplicated?

Is scope too broad?

Are several components coordinating the same state?

Do we have hidden subscriptions?

Is RxJS solving an actual temporal problem?

Is the store becoming a miscellaneous service?

Are errors represented at the right layer?

Did routing become duplicated state?

Does any abstraction now have two real consumers?
```

Refactor based on evidence.

---

# 73. Architecture validation scenarios

Examples:

```text
Given route id changes from A to B
When A request is still running
Then stale A result cannot replace B.
```

```text
Given Save is already running
When user presses Save again
Then duplicate mutation is prevented according to chosen concurrency policy.
```

```text
Given API returns validation errors
Then editor receives field/domain errors without understanding HTTP DTO shape.
```

```text
Given user leaves the feature route
Then route-scoped feature state is destroyed.
```

```text
Given the page reloads with the same URL
Then URL-owned filter state is reconstructed.
```

Test architecture semantics, not only individual functions.

---

# 74. State architecture review loop

Present:

1. State Inventory
2. Source-of-Truth map
3. State Topology
4. Provider Topology
5. Async Workflow Table
6. Error Strategy
7. proposed store/service/resource structure
8. implementation slices

Ask user to:

```text
accept
simplify
change owner
change lifetime
change URL ownership
change concurrency
move responsibility
remove store
introduce store
change loading strategy
```

Revise until accepted.

Do not silently implement a contested state architecture.

---

# 75. Save accepted state plan

Save to:

```text
docs/planning-sessions/<date>-<feature>-state-runtime.md
```

Include:

```text
# Behavioral input

# State Inventory

# Sources of Truth

# URL state

# State Topology

# Provider Topology

# Store contracts

# Route integration

# Resource/resolver decisions

# RxJS boundaries

# Async workflows

# Concurrency decisions

# HTTP architecture

# Error strategy

# Cache/persistence decisions

# Implementation slices

# Verification scenarios

# Deferred complexity
```

---

# Anti-pattern checklist

Reject or reconsider:

```text
[ ] root provider for feature-local state

[ ] copying route state into several writable stores

[ ] store created for a single trivial local signal

[ ] service with API + state + navigation + UI notifications + formatting

[ ] BehaviorSubject used by default where Signal is simpler

[ ] effect copying one writable signal into another

[ ] manual subscription without lifecycle ownership

[ ] rxMethod used for every async operation

[ ] resolver used for every page HTTP request

[ ] guard used for data initialization

[ ] interceptor containing feature business logic

[ ] global error toast for every failure

[ ] global loading boolean

[ ] API DTO shape leaking into templates

[ ] multiple independent caches for the same remote state

[ ] automatic retry of non-idempotent mutation

[ ] optimistic update without rollback policy

[ ] storing values that are purely derived

[ ] one giant feature status for independent async operations

[ ] facade that only mirrors a store method-for-method

[ ] custom SignalStore feature before repeated semantics exist

[ ] store constructor/lifecycle starting hidden workflows without architectural reason
```

---

# Definition of Done

State architecture is ready when:

```text
[ ] Every mutable value has one authoritative source.

[ ] URL-owned state stays URL-owned.

[ ] Derived state is computed instead of synchronized.

[ ] Provider lifetimes match responsibility lifetimes.

[ ] Local state remains local until coordination requires promotion.

[ ] Store boundaries correspond to cohesive feature state.

[ ] Store public API hides implementation details.

[ ] RxJS is used for temporal/event-stream semantics, not ceremony.

[ ] Every important async operation has explicit concurrency semantics.

[ ] Resource/resolver/store loading decisions are justified.

[ ] Route guards only own navigation decisions.

[ ] HTTP interceptors contain only cross-cutting transport concerns.

[ ] Expected errors are represented by the feature layer that understands them.

[ ] Unexpected errors have a global reporting boundary.

[ ] Server state and client state are distinguished.

[ ] Cache ownership and invalidation are explicit when caching exists.

[ ] SignalStore features are extracted only from repeated semantic responsibilities.

[ ] API DTOs are isolated where their shape is unstable or external.

[ ] State architecture can be implemented incrementally from a simple working version.
```