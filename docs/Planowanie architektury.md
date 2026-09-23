
# Planujemy : Architektura

# Kryteria podziału

| Kryterium | Pytanie kontrolne |
|---|---|
| **Blast radius / powód zmiany** | Czy zmiana ma jedno źródło (biznesowe, organizacyjne, techniczne) i nie wymusza zmian gdzie indziej? |
| **Reużywalność** | Czy to jest reużywalne wizualnie/technicznie, niezależnie od reguł biznesowych/organizacyjnych? |
| **Spójność reguł biznesowych** | Czy różne features muszą korzystać z tego w ten sam, spójny sposób? |
| **Liczba instancji** | Jedna instancja, jedna konfiguracja (singleton) vs wiele instancji z różnymi parametrami? |
| **Kierunek zależności** | Czy zmiany płyną tylko w dół (downstream), nigdy w górę? |

Dodatkowe wymiary podziału: Katalogi, Routing, Komponenty, Stan.

# Struktura Katalogów

```
core/
  guards/           # strażnicy tras — jedna, spójna polityka dostępu dla całej app
  interceptors/      # HTTP interceptory — jedna instancja, globalna reguła (auth, error handling)
  services/           # serwisy singleton (providedIn: 'root') — wspólne modele/reguły biznesowe
  tokens/             # InjectionToken — abstrakcje/kontrakty do wstrzykiwania

shared/
  ui/                 # komponenty prezentacyjne (dumb) — bez logiki biznesowej, wiele instancji
  pipes/
  directives/
  utils/              # czyste funkcje, bez Angulara, bez zależności od core/features

features/
  <module>/
    <module>.routes.ts   # lazy loading przez loadChildren
    pages/                # komponenty routowane (smart/container) — wstrzykują serwisy, trzymają stan
    components/           # komponenty prezentacyjne lokalne dla modułu
    data/                  # serwisy HTTP / resource() specyficzne dla modułu
    state/                 # lokalny stan (signals), wiele instancji jeśli provided per-komponent
```

## Rola katalogów w skrócie

- **`core/`** — jedna instancja, jedna spójna reguła biznesowa/polityka dla całej aplikacji. Zmiany tu wpływają na wszystkie features (downstream) — **features nie mogą modyfikować core**.
- **`shared/`** — czysto techniczne/wizualne, bez logiki biznesowej. Wiele niezależnych instancji, różne parametry w różnych miejscach. Niska częstotliwość zmian, bo ma wielu konsumentów (koszt zmiany jak w bibliotece publikowanej wewnętrznie).
- **`features/<module>/`** — izolowane od siebie nawzajem. Najtańsze i najbezpieczniejsze miejsce na zmiany (jeden konsument = samo siebie). Duplikacja między features jest akceptowalna, dopóki nie powtórzy się to 3. raz.

# Kierunki importów / wstrzykiwania

```mermaid
graph TD
    shared["shared/ (UI, utils)"]
    core["core/ (modele, reguły, DI tokens)"]
    f1["features/orders"]
    f2["features/catalog"]
    f3["features/checkout"]

    core --> shared
    f1 --> core
    f1 --> shared
    f2 --> core
    f2 --> shared
    f3 --> core
    f3 --> shared

    f1 -.-x f2
    f2 -.-x f3
```

Zasady:

- `shared` nie zależy od nikogo — najbardziej stabilna, dolna warstwa.
- `core` może zależeć od `shared`, nigdy od `features`.
- `features/*` zależą od `core` i `shared`, **nigdy od siebie nawzajem**.
- Wspólna logika potrzebna w dwóch features → sygnał, że powinna wejść do `core` (nie że features mają się importować).
- Egzekwowanie: lint (`eslint-plugin-boundaries` / Nx module boundaries), nie tylko konwencja nazw katalogów.

# Implementacja vs abstrakcja (Dependency Inversion)

Zasada: im wyżej w hierarchii importów, tym bardziej abstrakcyjny kontrakt, nie konkretna implementacja.

- **`core/tokens/`** — definiuje **abstrakcje** poprzez `InjectionToken` lub interfejsy (np. `AUTH_PROVIDER`, `PaymentGateway`), z których korzystają features.
- **Konkretna implementacja** może:
  - siedzieć w `core/services/` (jedna, obowiązująca dla całej app — np. `AuthService` implementujący `AUTH_PROVIDER`),
  - albo być dostarczana lokalnie przez `features/<module>` przez `providers` w routach/komponentach (np. inny `PaymentGateway` w trybie testowym vs produkcyjnym).
- Features **wstrzykują token/abstrakcję**, nie znają konkretnej klasy — dzięki temu core może zmienić implementację bez dotykania features, a features nie mogą zmieniać core.
- `shared/` nie powinno zawierać abstrakcji biznesowych — tylko konkretne, gotowe komponenty/utile do użycia wprost.

## Skrót decyzyjny

| Masz... | I to jest... | Trafia do |
|---|---|---|
| Jedna instancja, spójna reguła biznesowa dla wszystkich | Kontrakt + jedna implementacja | `core/` |
| Wiele instancji, technika/UI, bez logiki biznesowej | Konkretna implementacja | `shared/` |
| Wiele instancji, ale niesie regułę biznesową jednego modułu | Konkretna implementacja | `features/<module>/state`\|`data` |
| Zależność, którą trzeba podmieniać (testy, warianty) | Abstrakcja (token/interfejs) | `core/tokens` + implementacja w `core` lub `features` |