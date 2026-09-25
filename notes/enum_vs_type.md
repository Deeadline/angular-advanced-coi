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
      return Math.PI * shape.radius ** 2;
    case 'rectangle':
      return shape.width * shape.height;
    case 'triangle':
      return (shape.base * shape.height) / 2;
    default:
      // exhaustiveness check: fails to compile if a Shape variant is unhandled
      const _exhaustive: never = shape;
      return _exhaustive;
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
