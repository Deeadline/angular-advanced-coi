```ts

// Enums + Set Operations:

type FILTERSA = 'x' | 'y' | 'z';
type FILTERSB = '1' | '2' | '3';

const FiltersC = ['q', 'y'] as const;
type FiltersC = typeof FiltersC;

type FiltersAB = FILTERSA | FILTERSB;
type FIletersALL = FiltersC | FILTERSB;

type Intersect = FILTERSA & FiltersAB;

let fAB: FiltersAB = '1';
fAB = '2';


// Declaration Merging:

interface Core {
  A: 'A';
}

// plugin.ts
interface Core {
  B: 'B';
}

type plugin = keyof Core;
const p: plugin = 'A';
```


## Abstract Data Types (ADTs) in TypeScript

### Sum types (tagged/discriminated unions)

```ts
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'rectangle'; width: number; height: number }
  | { kind: 'triangle'; base: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      // shape.kind // == 'circle'
      // shape.width //
      return Math.PI * shape.radius ** 2;
    case 'rectangle':
      return shape.width * shape.height;
    case 'triangle':
      return (shape.base * shape.height) / 2;
    default:
      // exhaustiveness check: fails to compile if a Shape variant is unhandled
      // const _exhaustive: never = shape;
      shape satisfies never;
      throw new Error('Unhandler shape type');
    // return shape;
  }
}
```

### Product types (tuples / interfaces)

```ts
// Product type: combination of independent values, all present at once
type Point = { x: number; y: number };
type Pair<A, B> = [A, B];

const origin: Point = { x: 0, y: 0 };
const pair: Pair<string, number> = ['age', 30];
```

### Option/Maybe (modeling absence without null)

```ts
type Option<T> = { tag: 'some'; value: T } | { tag: 'none' };

const some = <T,>(value: T): Option<T> => ({ tag: 'some', value });
const none: Option<never> = { tag: 'none' };

function map<T, U>(opt: Option<T>, fn: (value: T) => U): Option<U> {
  return opt.tag === 'some' ? some(fn(opt.value)) : none;
}

const found: Option<number> = some(42);
const missing: Option<number> = none;
```

### Result/Either (modeling success/failure)

```ts
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function parseNumber(input: string): Result<number, string> {
  const n = Number(input);
  return Number.isNaN(n) ? { ok: false, error: `Invalid number: ${input}` } : { ok: true, value: n };
}

const result = parseNumber('42');
if (result.ok) {
  console.log(result.value);
} else {
  console.error(result.error);
}
```

### Stack (encapsulated ADT via class)

```ts
// Classic ADT: operations define the type, internal representation is hidden
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items.at(-1);
  }

  get isEmpty(): boolean {
    return this.items.length === 0;
  }
}

const stack = new Stack<number>();
stack.push(1);
stack.push(2);
stack.pop(); // 2
```

### Queue (encapsulated ADT via readonly interface + factory)

```ts
interface Queue<T> {
  readonly size: number;
  enqueue(item: T): Queue<T>;
  dequeue(): [T | undefined, Queue<T>];
}

function createQueue<T>(items: readonly T[] = []): Queue<T> {
  return {
    size: items.length,
    enqueue: (item) => createQueue([...items, item]),
    dequeue: () => [items[0], createQueue(items.slice(1))],
  };
}

let queue = createQueue<string>();
queue = queue.enqueue('a').enqueue('b');
const [head, rest] = queue.dequeue(); // head: 'a'
```

### Nested ADT: DataFetcher<T> state machine

```ts
// Nested tagged unions modeling a data-fetching state machine
type DataFetcherState<T, E = string> =
  | { status: 'idle' }
  | { status: 'fetching' }
  | { status: 'fetched'; state: FetchedState<T, E> };

type FetchedState<T, E> =
  | { status: 'loaded'; data: T, error:never }
  | { status: 'errored'; error: E, data:never };

class DataFetcher<T, E = string> {
  private state: DataFetcherState<T, E> = { status: 'idle' };

  get current(): DataFetcherState<T, E> {
    return this.state;
  }

  start(): void {
    if (this.state.status === 'fetching') return;
    this.state = { status: 'fetching' };
  }

  succeed(data: T): void {
    this.state = { status: 'fetched', state: { status: 'loaded', data } };
  }

  fail(error: E): void {
    this.state = { status: 'fetched', state: { status: 'errored', error } };
  }

  reset(): void {
    this.state = { status: 'idle' };
  }

  match<R>(handlers: {
    idle: () => R;
    fetching: () => R;
    loaded: (data: T) => R;
    errored: (error: E) => R;
  }): R {
    switch (this.state.status) {
      case 'idle':
        return handlers.idle();
      case 'fetching':
        return handlers.fetching();
      case 'fetched':
        switch (this.state.state.status) {
          case 'loaded':
            return handlers.loaded(this.state.state.data);
          case 'errored':
            return handlers.errored(this.state.state.error);
          default:
            this.state.state satisfies never;
            throw new Error('Unhandled fetched state');
        }
      default:
        this.state satisfies never; // Exhaustiveness check + Type Guards
        throw new Error('Unhandled DataFetcher state');
    }
  }
}

async function fetchUser(fetcher: DataFetcher<{ id: number; name: string }>) {
  fetcher.start();
  try {
    const data = await Promise.resolve({ id: 1, name: 'Ada' });
    fetcher.succeed(data);
  } catch (e) {
    fetcher.fail(String(e));
  }
}

const userFetcher = new DataFetcher<{ id: number; name: string }>();
const message = userFetcher.match({
  idle: () => 'Not started',
  fetching: () => 'Fetching...',
  loaded: (data) => `Loaded ${data.name}`,
  errored: (error) => `Failed: ${error}`,
});
```

### Reducer with ADT-strict discriminated union actions + const action creators

```ts
interface CounterState {
  count: number;
}

// Sum type of actions: each variant tagged by `type`, payload shape strict per-variant
type CounterAction =
  | { type: 'increment'; step: number }
  | { type: 'decrement'; step: number }
  // | { type: 'reset' };
  | ReturnType<typeof reset>

// const action creators: no classes, return value is inferred as the exact literal variant
const increment = (step = 1) => ({ type: 'increment', step }) as const satisfies CounterAction;
const decrement = (step = 1) => ({ type: 'decrement', step }) as const satisfies CounterAction;
const reset = () => ({ type: 'reset' }) as const satisfies CounterAction;

function counterReducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case 'increment':
      return { count: state.count + action.step };
    case 'decrement':
      return { count: state.count - action.step };
    case 'reset':
      return { count: 0 };
    default:
      // exhaustiveness check: fails to compile if a CounterAction variant is unhandled
      action satisfies never;
      throw new Error('Unhandled action type');
  }
}

let state: CounterState = { count: 0 };
state = counterReducer(state, increment(5));
state = counterReducer(state, decrement());
state = counterReducer(state, reset());
```




