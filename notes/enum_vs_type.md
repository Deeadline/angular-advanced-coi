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
