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

# Core principle

Architecture should reflect:

```text
ownership
lifetime
direction
cardinality
variability
rate of change
dependency direction
```

Mechanisms such as:

```text
signal()
input()
output()
model()
service
store
InjectionToken
provider
contentChild()
viewChild()
ng-content
ng-template
API
CSS variables
```

are implementation tools, not architecture by themselves.

---


# 1. Gather behavioral input

Input should contain as much as available of:

```text
feature/page/component tree

user-visible actions

data displayed

editable values

derived values

async operations

navigation

validation

permissions

cross-component interactions

dynamic composition requirements

extension/plugin requirements

persistence requirements
```

Repository code is also input.

Do not ask the user questions that can be answered by inspecting existing code.

---

# 2. Create a Responsibility Map

Before selecting mechanisms identify responsibilities.

Example:

```text
OrderDetailsPage
│
├── loads order
├── owns selected order id
├── coordinates save
└── decides navigation protection

OrderEditor
│
├── owns editable draft
├── validates fields
└── exposes "dirty" capability

OrderSummary
│
└── displays immutable ViewModel

SaveBar
│
├── displays save state
└── requests save
```

Separate:

```text
DATA
STATE
DERIVED STATE
COMMAND
POLICY
CONFIGURATION
CAPABILITY
SIDE EFFECT
COMPOSITION
PRESENTATION
```

One component/service does not need one category only, but unrelated responsibilities should not accumulate accidentally.

---


# 5. Value source decision

## Hardcoded value

Use when the value:

- belongs permanently to the responsibility,
- does not vary between instances,
- is not business configuration,
- changes only with code.

Example:

```text
OrderStatusBadge owns its default icon mapping.
```

Do not pass an invariant through several parents.

---

## Dictionary / lookup table

Use when:

```text
finite mapping
declarative
pure
no runtime state
```

Examples:

```text
status → label
status → icon
document type → metadata
```

Prefer immutable data/functions over a service when there is no service responsibility.

---

## Configuration

Use when the value:

- varies by environment/application/feature setup,
- is stable during a scope,
- is not interactive state.

Choose scope intentionally:

```text
module constant
feature config
InjectionToken config
application config
```

Do not put configuration into mutable state merely because components need to read it.

---

## Input

Use when:

```text
parent composition decides the value
AND
different component instances may legitimately receive different values
```

Inputs are explicit component API.

Do not use input merely because the parent happens to know a value.

---

# 6. State ownership decision

Use the **lowest stable owner that coordinates all writers/readers**.

```text
one component
    ↓
local state

parent + one controlled child
    ↓
parent state + input/output or model

several components in one subtree
    ↓
scoped provider/service

several areas of one feature
    ↓
feature state/store/facade

application-wide concern
    ↓
app-level service/store

canonical remote state
    ↓
server/API + client representation/cache
```

Never promote state merely to avoid passing one input.

---

# 7. Local state

Default mutable UI state to the component that owns it.

Examples:

```text
expanded
active tab
temporary filter text
hover-independent UI mode
menu open
local draft if nobody else needs it
```

Prefer:

```text
signal()
computed()
```

for synchronous reactive component state.

Keep derived values derived.

Do not duplicate:

```text
firstName
lastName
fullNameState
```

when `fullName` can be computed.

---

# 8. Derived state

Use `computed` or a pure selector/mapper when a value is determined entirely by other state.

Rule:

```text
If it can be recomputed reliably,
do not store another authoritative copy.
```

Avoid synchronization effects between two copies of the same information.

---

# 9. Input / Output

Prefer `input()` / `output()` for explicit parent-child API when:

```text
parent owns data
child consumes it

child reports events/intent
parent decides consequences
```

Example:

```text
ProductList
    │ products
    ▼
ProductRow

ProductRow
    │ editRequested(id)
    ▲
ProductList
```

Outputs should preferably represent semantic events:

```text
saveRequested
selectionChanged
removeRequested
```

rather than implementation events:

```text
buttonClicked
divClicked
```

---

# 10. model()

Use `model()` for a value whose responsibility is genuinely bidirectional.

Good examples:

```text
selected value
toggle value
slider value
custom form control value
controlled widget state
```

Ask:

> Is there conceptually one value that both parent and child are allowed to modify?

If yes, `model()` may be appropriate.

If the child merely reports an action and the parent decides state:

```text
input + output
```

is clearer.

Do not turn arbitrary component APIs into two-way binding.

---

# 11. Scoped provider / context pattern

Use a component/route provider when several descendants collaborate around one scoped responsibility.

Example:

```text
EditorShell
providers: [EditorSession]

├── Toolbar
├── Editor
├── ValidationSummary
└── SaveBar
```

They may all inject:

```text
EditorSession
```

without threading the same state through every intermediate component.

This is effectively a **scoped context**.

Good when:

- lifetime matches a subtree,
- children belong to one collaboration,
- intermediate components should not forward state,
- multiple instances of the subtree require independent state.

Do not make it `root` simply because it is injectable.

Scope is an architectural decision.

---

# 12. Service vs Store

A service represents a responsibility/capability.

A store represents coordinated state transitions and derived state.

Use a simple service when the responsibility looks like:

```text
calculate price
request confirmation
load API resource
format domain value
perform operation
```

Use a store/state object when it looks like:

```text
state
actions
derived selectors
async lifecycle
coordinated transitions
```

Do not turn every service into a store.

Do not use a store as a generic place for functions.

---

# 13. Feature facade

Use a feature facade when a page/component should depend on a stable feature capability rather than several internal services/stores.

Example:

```text
OrdersPage
     │
     ▼
OrdersFacade
     │
     ├── OrdersState
     ├── OrdersApi
     └── Permissions
```

A facade is useful when it reduces meaningful coupling.

Do not create a facade that only renames every store method 1:1.

Evidence should exist that the consumer benefits from the simpler boundary.

---

# 14. Inject abstractions, not implementations

When the consumer needs a **capability or policy**, prefer a narrow token contract.

Avoid:

```text
NavigationGuard
    ↓ knows
ComplexInvoiceEditorComponent
```

Prefer:

```text
NavigationGuard
    ↓
MAY_HAVE_UNSAVED_STATE
    ↑
ComplexInvoiceEditorComponent provides capability
```

Conceptually:

```text
MayHaveUnsavedState
- hasUnsavedChanges(): boolean
```

The consumer knows the capability, not the concrete editor.

This follows:

```text
Dependency Inversion
Interface Segregation
Open/Closed
```

---

# 15. Capability tokens

Create narrow tokens around what consumers need.

Prefer:

```text
CAN_SAVE
CAN_RESET
MAY_HAVE_UNSAVED_STATE
VALIDATION_SOURCE
SELECTION_CONTEXT
EDITOR_COMMANDS
```

over:

```text
EDITOR_COMPONENT
```

Token names should describe capability/responsibility.

Avoid giant interfaces containing every method of the implementation.

---

# 16. Provider Strategy pattern

Use an `InjectionToken` + provider when behavior may vary independently from its consumer.

Example:

```text
FormField
    │
    ▼
ERROR_MATCHING_POLICY
    │
    ├── DefaultPolicy
    ├── SubmitOnlyPolicy
    └── ImmediatePolicy
```

Consumer:

```text
depends on policy
```

Composition root:

```text
chooses implementation
```

Good candidates:

```text
validation policy
error matching
pricing policy
navigation policy
serialization
authorization decision
sorting policy
date strategy
storage strategy
feature-specific behavior
```

Do not create a strategy if there is currently only one trivial behavior and no independent change pressure.

Start concrete.

Extract when variation is demonstrated.

---

# 17. useExisting / capability bridge

Use an existing component/service as the implementation of a narrower token when the object already owns that capability.

Conceptually:

```text
EditorComponent
provides:
MAY_HAVE_UNSAVED_STATE
    useExisting EditorComponent
```

Consumers/querying parents depend on:

```text
MAY_HAVE_UNSAVED_STATE
```

rather than:

```text
EditorComponent
```

This is best understood as a:

```text
capability bridge
port/adapter boundary
```

rather than requiring consumers to know the implementation.

---

# 18. Query by capability

If a container must coordinate children that opt into a protocol, query for the protocol/token rather than concrete classes.

Prefer conceptually:

```text
viewChildren(SAVEABLE)
contentChildren(VALIDATABLE)
```

over:

```text
viewChildren(CustomerEditorComponent)
```

when the parent only needs:

```text
save()
validate()
isDirty()
```

This enables heterogeneous children.

Example:

```text
Workspace
├── InvoiceEditor     provides DIRTY_STATE
├── NotesEditor       provides DIRTY_STATE
└── AttachmentsPanel  provides DIRTY_STATE
```

Workspace can ask:

```text
Does any DIRTY_STATE participant have pending changes?
```

without importing each implementation.

---

# 19. View queries vs content queries

Use **view queries** when coordinating objects created by the component's own template.

Use **content queries** when coordinating objects supplied by the consumer through content projection.

Ask:

```text
Who owns construction/composition of the child?
```

If component template owns it:

```text
viewChild / viewChildren
```

If caller projects it:

```text
contentChild / contentChildren
```

Do not query DOM/component internals if an explicit API would be simpler.

---

# 20. Avoid concrete ViewChild coupling

Avoid:

```text
viewChild(EditorComponent)
```

solely to call arbitrary methods on it.

Acceptable when parent and child intentionally form one tightly-coupled implementation unit.

Prefer token/capability when:

- multiple implementations may participate,
- the parent only needs a subset of functionality,
- implementation type is irrelevant,
- testing benefits from abstraction.

---

# 21. Content projection

Use `ng-content` when the child owns the frame/layout/protocol but the caller owns static content.

Example:

```text
Dialog
├── projected title
├── projected body
└── projected actions
```

Content projection communicates **structure**, not application state.

Do not replace simple component data APIs with projection when content is genuinely just data.

---

# 22. Template composition

Use `ng-template` / `TemplateRef` when:

```text
container owns rendering timing/iteration/context
caller owns rendering strategy
```

Example:

```text
DataList owns:
- iteration
- empty state
- loading state

caller supplies:
- item template
```

Useful for:

```text
tables
lists
tree nodes
virtualized rows
menus
render strategies
```

Prefer templates when consumers need rendering context.

---

# 23. Composite pattern

Use Composite when leaf and container nodes should participate in the same conceptual structure.

Good candidates:

```text
forms
navigation trees
menus
document trees
layout schemas
filter expressions
rules
permission trees
```

Example:

```text
FormNode
├── FieldNode
├── GroupNode
│   ├── FieldNode
│   └── GroupNode
└── ArrayNode
```

Consumers operate on:

```text
FormNode
```

rather than branching everywhere on concrete implementation.

Do not introduce Composite merely because data happens to be nested JSON.

The uniform operation over leaf/container is the important property.

---

# 24. Builder pattern

Use a Builder when constructing a complex valid structure is itself a meaningful process.

Candidates:

```text
dynamic forms
table definitions
query definitions
workflow structures
complex test fixtures
```

Prefer lightweight functional builders over mutable OO fluent builders.

Example architecture:

```text
raw specification
    ↓
small builder functions
    ↓
validated configuration tree
```

Builder is useful when it:

- hides construction ceremony,
- enforces valid combinations,
- provides useful defaults,
- creates declarative configuration.

Do not add Builder to construction that is already clear as an object literal.

---

# 25. Strategy pattern

Use Strategy when:

```text
one responsibility
multiple interchangeable algorithms/policies
selection belongs outside consumer
```

Implementation choices can be provided via:

```text
InjectionToken
input
configuration registry
factory
```

Prefer DI token when the strategy belongs to the composition/application boundary.

Prefer input when each visual component instance legitimately selects its own simple behavior.

---

# 26. Chain of Responsibility

Use when multiple independent handlers may process the same request sequentially.

Candidates:

```text
validators
HTTP interceptors
request transformations
command middleware
authorization checks
import processing stages
normalization pipelines
```

Model:

```text
request
  ↓
handler
  ↓
handler
  ↓
handler
  ↓
result
```

Use only if:

- handlers are independently meaningful,
- order is clear or irrelevant by contract,
- adding another handler should not modify existing handlers.

Do not disguise ordinary sequential application logic as a framework.

---

# 27. Multi-provider / plugin registry

Use Angular multi providers when independently supplied implementations should register into a collection.

Good examples:

```text
validators
menu contributions
toolbar actions
import handlers
serialization handlers
feature plugins
command handlers
```

Conceptually:

```text
FEATURE_ACTIONS
  ├── Action A
  ├── Action B
  └── Action C
```

Consumer sees:

```text
readonly Action[]
```

This is useful for Open/Closed architecture.

Avoid when a direct array/configuration is simpler and centrally owned.

---

# 28. Registry pattern

Use a registry when implementation is selected by a runtime key.

Example:

```text
document.type
      ↓
renderer registry
      ↓
renderer
```

Candidates:

```text
document renderer
field editor
exporter
importer
widget factory
```

Prefer:

```text
Map<Key, Capability>
```

or equivalent declarative data over large `switch` statements when extension is genuinely expected.

A small stable switch is not automatically a problem.

---

# 29. Factory pattern

Use a factory when choosing/constructing an implementation requires runtime context.

Example:

```text
configuration
+ current domain value
      ↓
factory
      ↓
strategy/handler
```

If DI configuration can select implementation statically, prefer providers.

Do not add factories merely to wrap constructors.

---

# 30. Adapter / Mapper pattern

Use Adapter when an external interface does not match the responsibility needed internally.

Typical boundary:

```text
external API
     ↓
adapter/mapper
     ↓
feature contract
```

Good for:

```text
HTTP DTOs
browser APIs
third-party libraries
storage
analytics
maps
editors
```

Protect feature code from third-party implementation details.

---

# 31. Command pattern

Use commands as values when actions need to be:

```text
listed
configured
queued
logged
authorized
undone
dispatched
rendered dynamically
```

Example:

```text
Toolbar
    receives:
    Command[]

Command:
- id
- label
- availability
- execute()
```

Useful for:

```text
toolbars
menus
table row actions
keyboard commands
workflow operations
```

Do not wrap every normal method call in a command object.

---

# 32. Mediator / coordination service

Use a mediator when multiple peers need coordination but should not depend directly on each other.

Example:

```text
FilterPanel ─┐
Results      ├── SearchSession
Selection    ┤
Toolbar      ┘
```

The components know the session/coordinator.

They do not know each other.

A scoped store often naturally serves as the mediator.

Avoid a global event bus.

---

# 33. State machine / discriminated state

Use explicit state variants when states are mutually exclusive and behavior differs significantly.

Prefer:

```text
idle
loading
ready(data)
saving(data)
error(error)
```

over unrelated booleans:

```text
isLoading
hasError
isReady
isSaving
```

that can accidentally form impossible combinations.

Use discriminated unions or equivalent structured state.

Especially useful for:

```text
async workflows
multi-step editors
upload flows
authentication flows
payment flows
wizards
```

---

# 34. Policy / Specification pattern

Use a pure policy/specification when business decisions should be independently testable.

Example:

```text
canEditOrder(user, order)
isInvoicePayable(invoice)
shouldShowWarning(state)
```

Start as a pure function.

Promote to injected policy only when the implementation must vary by context.

Do not start every rule as an injectable service.

---

# 35. Directive as behavior composition

Use a directive when behavior belongs to an element/component but does not justify another wrapper component.

Good candidates:

```text
keyboard behavior
focus management
permission behavior
drag/drop behavior
analytics instrumentation
host interaction protocol
provider contribution
```

A directive is often better than:

```text
WrapperComponent
  └── ActualComponent
```

when no new visual structure is required.

---

# 36. CSS communication is separate

CSS variables/host attributes solve **visual configuration**, not application state.

Use:

```text
CSS custom property
```

for parent → child supported styling override.

Use:

```text
host attribute / variant
```

for semantic visual state.

Example:

```text
variant="compact"
state="error"
```

Do not use CSS classes/attributes as a hidden application communication channel.

Do not use Angular application state purely to transport style values that belong to CSS.

---

# 37. API / remote state

API is an external authority, not just another service.

Separate:

```text
transport
remote representation
client feature state
derived ViewModel
```

Typical flow:

```text
API
 ↓
DTO
 ↓
adapter/mapper
 ↓
feature state
 ↓
derived ViewModel
 ↓
components
```

Not every feature requires every layer.

Use the minimum boundaries needed to prevent external contracts from leaking everywhere.

---

# 38. Event bus rule

Do not introduce a general global event bus for component communication.

It obscures:

```text
ownership
dependency direction
event lifetime
possible consumers
```

Prefer:

```text
explicit output
scoped coordinator/store
command handler
specific application service
```

Events are valuable when their scope and contract are explicit.

---

# 39. Effects

Use effects for synchronizing state with **external side effects**.

Examples:

```text
document title
storage
imperative third-party API
logging
analytics
URL/browser integration
```

Do not normally use effects to propagate one application signal into another signal.

Prefer:

```text
computed
explicit action
shared authoritative state
```

Avoid hidden reactive synchronization chains.

---

# 40. Rate-of-change analysis

For every abstraction ask:

```text
What changes independently?
```

Example:

```text
Form structure          changes with feature requirements
Validation rules        change with business policy
Visual rendering        changes with design
Persistence             changes with API
Error presentation      changes with UX policy
```

If two concerns change independently, consider separating them.

If they always change together and have one consumer, keep them together.

SRP means:

> one coherent reason to change

not:

> one tiny function per file.

---

# 41. Dependency direction

Prefer:

```text
high-level policy
        ↓ abstraction
low-level implementation
```

rather than:

```text
high-level feature
        ↓ concrete widget/service internals
```

Consumers depend on the narrowest stable capability they require.

---

# 42. Interface segregation

Expose capability-specific contracts.

Bad:

```text
EditorApi
- save
- reset
- print
- export
- isDirty
- validate
- focus
- openHistory
- ...
```

when a navigation guard only needs:

```text
MayHaveUnsavedState
- hasUnsavedChanges
```

Split capabilities by consumer need.

A component may provide several narrow capability tokens.

---

# 43. Communication mechanism decision table

Use this default mapping:

| Need | Preferred mechanism |
|---|---|
| permanent local constant | hardcoded/local constant |
| pure finite mapping | dictionary/pure function |
| stable application configuration | config / InjectionToken |
| parent supplies instance-specific value | `input()` |
| child reports semantic action | `output()` |
| parent and control share one writable value | `model()` |
| one component mutable state | local `signal()` |
| derived state | `computed()` |
| several descendants share one lifecycle | scoped provider/service |
| coordinated feature state | feature store/state |
| behavior implementation varies | InjectionToken strategy |
| consumer needs narrow capability | InjectionToken / port |
| parent coordinates heterogeneous children | query by token/capability |
| caller supplies static structure | `ng-content` |
| caller supplies rendering strategy/context | `ng-template` |
| dynamic hierarchical structure | Composite |
| complex declarative construction | functional Builder |
| extensible list of handlers | multi-provider / registry |
| sequential extensible processing | Chain of Responsibility |
| peers require coordination | scoped mediator/store |
| external contract differs | Adapter/Mapper |
| application action must be data | Command |
| mutually exclusive workflow states | state machine / ADT |
| supported visual customization | CSS custom property |
| semantic visual mode | host attribute / variant |
| external authoritative data | API/data layer |

This table provides defaults, not absolute rules.

---

# 44. Selection procedure

For each problem ask in order.

## A. What is it?

```text
value
state
derived value
event
command
policy
capability
composition
remote data
style
```

## B. Who owns it?

```text
leaf component
parent
subtree
page
feature
application
server
```

## C. Who can mutate it?

```text
nobody
one owner
parent and child
several collaborators
server
```

## D. Who consumes it?

```text
one child
parent
siblings
arbitrary descendants
feature
application
```

## E. What is its lifetime?

```text
constant
component
subtree
route
feature
application
persistent/server
```

## F. What may vary independently?

```text
value
algorithm
implementation
renderer
policy
number of participants
composition
```

## G. Is explicit coupling beneficial?

If parent and child are intentionally tightly related:

```text
input/output
```

may be better than DI abstraction.

Do not remove useful explicitness.

## H. Is the abstraction solving a demonstrated problem?

If not:

```text
stay concrete/local.
```

---

# 45. Architecture proposal output

Produce an ASCII communication diagram.

Example:

```text
OrderDetailsPage
│
├─ route id ───────────────► OrdersFacade
│                              │
│                              ├── OrdersApi
│                              └── OrdersState
│
├─ orderVM ────────────────► OrderSummary
│
├─ editableOrder ──────────► OrderEditor
│                              │
│                              └─ provides DIRTY_STATE
│
└─ queries DIRTY_STATE ◄────────┘
```

Annotate each edge:

```text
[input]
[output]
[model]
[DI]
[token]
[query-token]
[store]
[API]
[template]
```

---

# 46. Explain only non-obvious choices

For each important decision state:

```text
problem
chosen mechanism
owner
scope
why this is the smallest sufficient mechanism
what change it isolates
```

Example:

```text
DIRTY_STATE token

Why:
Navigation coordination requires only dirty-state capability.
It must not depend on OrderEditor implementation.

Scope:
editor subtree.

Benefit:
new editor implementation can participate without changing coordinator.
```

Do not explain trivial inputs individually.

---

# 47. Architecture review loop

Present:

1. Responsibility Map
2. Interaction Map
3. state ownership
4. communication diagram
5. non-obvious abstractions

Ask the user whether to:

```text
accept
simplify
make more explicit
change ownership
change scope
extract abstraction
remove abstraction
```

Do not proceed to implementation planning until accepted.

---

# 48. Prototype before abstraction

Default implementation strategy:

```text
STEP 1
implement the simplest concrete version

STEP 2
exercise real behavior

STEP 3
observe actual coupling/change pain

STEP 4
extract the smallest useful boundary

STEP 5
verify that the abstraction removed the concrete problem

STEP 6
only then consider reuse/promotion
```

Example:

```text
first:
OrderEditor directly implements dirty state

then:
navigation needs dirty state

extract:
MayHaveUnsavedState capability token

later:
three editors provide it

query:
DIRTY_STATE participants
```

Do not design the final plugin framework during step 1.

---

# 49. Abstraction maturity ladder

Promote architecture gradually.

```text
LEVEL 0
local code

LEVEL 1
named local function/value

LEVEL 2
component-local capability

LEVEL 3
feature abstraction/service/token

LEVEL 4
shared reusable abstraction

LEVEL 5
extensible registry/plugin architecture
```

A solution moves upward only because actual consumers/change patterns justify it.

Do not jump from LEVEL 0 to LEVEL 5.

---

# 50. Duplication before wrong abstraction

Two similar implementations may remain separate while their real responsibilities are still unclear.

Prefer temporary duplication over forcing different change dimensions into one abstraction.

Extract when the shared concept becomes evident.

---

# 51. Validate an extracted abstraction

After extraction ask:

```text
Did concrete consumers become simpler?

Can each side be understood independently?

Did dependency direction improve?

Can implementation change without changing consumer?

Is the abstraction smaller than what it replaced?

Does it have a meaningful name?

Would we still create it knowing the current requirements?
```

If most answers are no:

```text
collapse it back.
```

---

# 52. Pattern selection rule

Patterns are names for recurring solutions.

Do not implement a pattern because its name fits approximately.

Use a pattern when its **forces** are present.

Example:

Strategy requires:

```text
same responsibility
+
multiple interchangeable policies
+
external selection
```

Composite requires:

```text
tree structure
+
uniform treatment of leaf/container
```

Chain of Responsibility requires:

```text
multiple independent handlers
+
sequential processing
+
open extension
```

If those forces are absent, use simpler code.

---

# 53. Patterns usually worth recognizing

High practical value:

```text
Strategy
Adapter
Facade
Mediator
Composite
Command
Registry
Factory
Chain of Responsibility
State Machine
Specification/Policy
Dependency Injection
Ports & Adapters
Observer/reactive signals
```

Angular-specific architectural patterns:

```text
scoped provider/context
capability token
query-by-token
content projection protocol
template strategy
directive behavior composition
multi-provider plugin
```

Use frequently only where the problem matches.

---

# 54. Patterns usually lower priority

## Iterator

Usually JavaScript iterable APIs, arrays, generators and Angular rendering already solve iteration.

Use explicit Iterator only when traversal itself is a domain responsibility:

```text
lazy tree traversal
custom paginated sequence
streamed traversal
```

Do not create Iterator classes around ordinary arrays.

## Classic Builder class

Usually prefer functional declarative construction.

Use a stateful fluent Builder only when construction order/state itself provides real value.

## Inheritance-heavy Template Method

Prefer:

```text
composition
DI strategy
functions
directives
```

over component/service inheritance hierarchies.

---

# 55. Anti-pattern checks

Reject or reconsider architecture containing:

```text
root service for local UI state

store for every component

EventEmitter/event bus used globally

service merely to avoid one input

large interface injected everywhere

ViewChild concrete class for one tiny capability

effect used to synchronize writable signals

API DTO passed through entire UI

parent forwarding unchanged config through several levels

child importing parent implementation

feature importing internals of another feature

global token for a one-component concern

plugin registry with one fixed implementation

factory wrapping `new` without selection logic

builder around a simple object literal

strategy with only one trivial algorithm and no variation pressure
```

---

# 56. Implementation slices

After architecture acceptance define implementation in stages.

Example:

```text
Slice 1
local concrete behavior

Slice 2
verify interaction and state ownership

Slice 3
add required communication edge

Slice 4
extract demonstrated capability/policy

Slice 5
replace concrete dependency with token/abstraction

Slice 6
add second implementation only if required

Slice 7
promote scope only if actual reuse exists
```

Each slice must be independently understandable.

---

# 57. Verification scenarios

Architectural behavior should have concrete verification scenarios.

Example:

```text
Given OrderEditor is clean
When navigation is requested
Then navigation proceeds.

Given OrderEditor has unsaved changes
When navigation is requested
Then navigation coordinator detects DIRTY_STATE capability.

Given a different editor provides DIRTY_STATE
Then coordinator works without knowing its concrete type.
```

These scenarios verify the value of the abstraction.

---

# 58. Save architecture decision

Add the accepted state/communication plan to the feature planning session or save:

```text
docs/planning-sessions/<date>-<feature>-state-communication.md
```

Include:

```text
# Behavioral requirements

# Responsibility Map

# Interaction Map

# State ownership

# Communication diagram

# Capability/policy contracts

# Provider scopes

# Patterns selected

# Patterns explicitly rejected

# Prototype → abstraction steps

# Verification scenarios

# Deferred abstractions
```

Mark speculative future ideas:

```text
🚧 not implemented — insufficient current requirement
```

---

# Definition of Done

The architecture is ready for implementation when:

```text
[ ] Every mutable value has one authoritative owner.

[ ] Derived state is not duplicated unnecessarily.

[ ] State lifetime matches provider/store scope.

[ ] Parent-child communication is explicit where explicit coupling is useful.

[ ] DI is used for capability/policy/context rather than as hidden global state.

[ ] Consumers depend on narrow capabilities rather than concrete implementations where decoupling matters.

[ ] Queries use tokens/capabilities when concrete child type is irrelevant.

[ ] Content/view queries reflect ownership of composition.

[ ] Stores exist only for genuinely coordinated state.

[ ] API concerns remain behind feature data boundaries.

[ ] Effects synchronize with side effects rather than copy application state.

[ ] Dynamic structures use Composite/Builder only when their forces exist.

[ ] Extensibility mechanisms have real current extension pressure.

[ ] New abstractions were first validated through a simpler concrete implementation.

[ ] No abstraction was added only for hypothetical future reuse.
```
