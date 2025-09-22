# ✨ useState Hook Deep Dive ✨

Ee guide lo manam React lo `useState` hook ni poortiga, detail ga ardham chesukundam. Prathi concept, prathi use-case, mariyu common ga vache samasyalani cover chestanu. Ee guide `react.dev` docs meeda aadharapadi untundi.

## 🚀 `useState` Hook ante enti?

`useState` anedi oka React Hook. Idi mana function components lo "state" (ante, oka component gurtunchukovalasina data) ni add cheyadaniki, manage cheyadaniki anumatistundi.

State maarinappudu, React component ni malli render chestundi, UI lo aa maarpu kanipinchadaniki.

### Basic Flow Diagram

Ee diagram `useState` యొక్క basic flow ni చూపిస్తుంది:

```mermaid
graph TD
    A[useState(initialState)] --> B((state));
    A --> C{setState()};
    C --> D[Component Re-render];
    D --> B;
```

---

## ⭐ Mukhyaమైన JavaScript Concepts (Important JS Concepts) for State ⭐

React lo state tho panichesetappudu, konni core JavaScript concepts ardham chesukovadam chala mukhyam.

### Primitives vs. Reference Types

JavaScript lo data ni rendu rakalu ga vibhajinchavachu:

1.  **Primitive Types:** `string`, `number`, `boolean`, `null`, `undefined`.
    -   Veetini vaati **value** (viluva) dwara compare chestaru.
    -   **Example**: `const a = 5; const b = 5;` ekkada `a === b` anedi `true` avutundi.
    -   **React lo**: `setCount(5)` ni call cheste, `count` anedi already `5` ayithe, React re-render cheyadu endukante `Object.is(5, 5)` anedi `true`.

2.  **Reference Types:** `object`, `array`, `function`.
    -   Veetini vaati **reference** (memory lo unna address) dwara compare chestaru, lopala unna data tho kaadu.
    -   **Example**: `const a = { age: 30 }; const b = { age: 30 };` ekkada `a === b` anedi `false` avutundi, endukante `a` mariyu `b` veru veru memory locations lo unna rendu kotha objects.
    -   **React lo**: Idi chala mukhyaమైన vishayam. Meeru state lo unna object ni direct ga maarhiste (`user.age = 31; setUser(user);`), React re-render cheyadu. Endukante, `user` object yokka memory address maaraledu. Anduke manam eppudu **kotha object ni create cheyali**: `setUser({ ...user, age: 31 });`. Ee spread syntax (`...`) kotha memory location lo kotha object ni create chestundi.

Ee theda telusukovadam valla "naa state update ayyindi, kaani screen maaraledu" ane common bug ni easy ga solve cheyochu.

---

## 📖 Reference

### `useState(initialState)`

Component top-level lo state variable ni declare cheyadaniki `useState` call cheyali.

- **`initialState`**: Idi state ki manam ivvalanukuntunna modati (initial) value.
  - Idi component yokka **modati render** lo matrame upayogapadutundi. Taruvata renders lo idi ignore cheyabadutundi.
  - **Initializer Function 💡**: Performance kosam, `initialState` ga oka function ni pass cheyochu (`useState(createInitialTodos)`). Ee function kevalam initial render lo okkasari matrame run avuthundi. Idi expensive calculations (bhari gananalu) cheyetappudu chala manchidi.

- **Returns**: `useState` hook manaki rendu items unna oka array ni istundi:
  1.  **Current State**: Prastuta state value.
  2.  **`set` Function**: State ni update cheyadaniki upayoginche function.

### `set` Function (e.g., `setSomething(nextState)`)

Idi state ni update chesi, component ni re-render cheyadaniki trigger chestundi.

- **`nextState`**: State ki kottha value.
  - **Updater Function 🔄**: Manam `setState` ki direct value kakunda, oka function ni kuda pass cheyochu. `setAge(a => a + 1)`. Idi previous state meeda depend ayye updates ki chala useful. Ee function pending state ni argument ga teesukuni, kottha state ni return chestundi.
- **Caveats (Jagrathalu) 🚩**:
  - **State as a Snapshot**: `set` function call chesina ventane state variable maaradu. Adi next render lo maruthundi. Idi "state as a snapshot" ane chala mukhyaమైన concept.
  - **Batching**: React state updates ni batch chestundi. Ante, oka event handler lo enni `set` calls unna, anni kalipi okesaari re-render chestundi. Idi performance ni improve chestundi.

---

## 🚀 Vaadakam (Usage)

### 1. Component ki State Add Cheyadam (Adding state to a component)
`useState` tho manam numbers, strings, booleans lanti simple values ni state lo pettukovachu.

*Udaharana: Oka counter component.*

### 2. Previous State meeda Aadharapadi Update Cheyadam (Updating state based on the previous state)
Okkosari manam previous state value meeda aadharapadi kottha state ni calculate cheyalsi untundi.

- **Samasya**: `setCount(count + 1)` ni oke function lo chala sarlu call cheste, adi anukunnattu panicheyadu, endukante `count` value aa render lo maaradu (snapshot).
- **Parishkaram**: Updater function vaadali: `setCount(c => c + 1)`.

```mermaid
sequenceDiagram
    participant User
    participant Component
    participant React
    User->>Component: Clicks "+3" button
    Component->>React: setCount(c => c + 1)
    Component->>React: setCount(c => c + 1)
    Component->>React: setCount(c => c + 1)
    Note right of React: React ee updater functions ni<br/>oka queue lo pedutundi.
    React->>Component: Re-renders component
    Note right of Component: Final state 3 ga update avuthundi.
```

### 3. Objects & Arrays ni State lo Update Cheyadam
State lo unna objects or arrays ni **eppudu direct ga mutate cheyakoodadu**.

- **Golden Rule 🥇**: State is immutable (maarpanidi).
- **Thappu ❌**: `user.name = 'New Name'; setUser(user);`
- **Correct ✅**: Spread syntax (`...`) tho kotha object/array create chesi state ni replace cheyali.
  `setUser({ ...user, name: 'New Name' });`

### 4. Key tho State ni Reset Cheyadam
Oka component ki `key` prop ni change cheste, React aa component ni destroy chesi, malli kotthaga create chestundi. Daanitho aa component yokka state antha reset avutundi. Idi forms reset cheyadaniki chala useful.

### 5. Previous Renders nunchi Information Store Cheyadam
Idi chala rare use case. Render avuthunnappude state ni update cheyalsi vastundi. Deeniki chala jagratha ga undali.

- **Rule**: State set chese logic ni eppudu oka condition lo pettali (`if (prevCount !== count)`), lekapothe infinite loop lo padipotaru.

---

## 🛠️ Samasyalu & Parishkaralu (Troubleshooting)

1.  **"State update chesa, kani log cheste paatha value vastondi"**
    -   **Reason**: State as a snapshot. Aa render lo `state` value maaradu.
    -   **Parishkaram**: Next state ni oka local variable lo save chesukuni daanini log cheyandi.

2.  **"State update chesa, kani screen update avvatledu"**
    -   **Reason**: Meeru object/array ni direct ga mutate chestunnaru. React ki reference maaraledu kabatti, adi re-render cheyadu.
    -   **Parishkaram**: State ni eppudu kotha object/array tho replace cheyandi.

3.  **"Error: 'Too many re-renders'"**
    -   **Reason**: Render lo state ni direct ga, condition lekunda set cheyadam.
    -   **Common Mistake**: `onClick={handleClick()}` (function ni call chestunnaru) బదులుగా `onClick={handleClick}` (function ni pass cheyali).

4.  **"Naa initializer/updater function rendu sarlu run avutondi"**
    -   **Reason**: `StrictMode` lo idi normal behavior. Idi mee functions pure (kalankam leni) ga unnayo ledo check cheyadaniki help chestundi.
    -   **Parishkaram**: Functions ni pure ga raayandi (no side effects, no mutation). Idi development lo matrame, production lo okasare run avutundi.

5.  **"State ki function set cheyalani try chestunte, adi call avutondi"**
    -   **Reason**: React daanini updater function anukuntundi.
    -   **Parishkaram**: Function ni store cheyalante, daanini inko arrow function lo wrap cheyali: `setFn(() => someFunction)`.
