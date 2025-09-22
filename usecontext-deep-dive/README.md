# 🛰️ useContext Hook Deep Dive 🛰️

`useContext` anedi React lo oka mukhyaమైన hook. Deeni valla manam component tree lo data ni painunchi kindaki pass cheyochu, prathi level lo **props** (ante, properties) ni pass chese avasaram lekunda. Ee process ni "prop drilling" antaru, daanini `useContext` avoid chestundi.

---

## ⭐ Mukhyaమైన JavaScript Concepts (Important JS Concepts) for Context ⭐

### Reference Equality and Context Re-renders

`useContext` tho panichesetappudu, re-renders ela work avutayo ardham chesukovadaniki **reference equality** ane concept chala mukhyam.

- **The Problem:** Meeru `Provider` ki `value` prop ga oka object or function ni direct ga pass cheste, ila: `<MyContext.Provider value={{ name: 'Mawa' }}>`, `App` component re-render ayinappudalla, aa `{ name: 'Mawa' }` anedi memory lo oka **kotha object** ga create avutundi.
- React `Provider` lo `oldValue` mariyu `newValue` ni `Object.is(oldValue, newValue)` tho compare chestundi.
- Avi rendu veru veru object references kabatti, ee comparison eppudu `false` avutundi, lopala data okate unna sare.
- **Result:** Ee `Context` ni consume chese prathi component anavasaranga re-render avutundi. Idi pedda applications lo performance issues ki daari teestundi.
- **Parishkaram (Solution):** Anduke manam context value (object or function) ni `useMemo` or `useCallback` hooks tho wrap chesi stabilize cheyali. Ee vishayam gurinchi manam `OptimizedContext.js` example lo chusam.

---

### Provider-Consumer Model Diagram 🎁📥

Ee diagram `useContext` యొక్క core model ni చూపిస్తుంది:

```mermaid
graph TD
    subgraph App Component
        A[createContext(defaultValue)] --> B(MyContext);
        C["MyContext.Provider value={...}"]
    end

    subgraph "Component Tree (No Prop Drilling)"
        C --> D(Component A);
        D --> E(Component B);
        E --> F(Component C);
    end

    subgraph "Deeply Nested Consumer"
        F -- "Reads value directly" --> G["useContext(MyContext)"];
    end

    B -- " is used by " --> G;

    style C fill:#f9f,stroke:#333,stroke-width:2px
    style G fill:#ccf,stroke:#333,stroke-width:2px
```

---

### **Reference 📖**

**`useContext(SomeContext)`**

- `useContext` ni component top-level lo call cheyali. Idi oka **context object** (ante, `createContext` tho create chesina object) ni argument ga teesukuntundi.
- **Returns**: Idi aa **context** యొక్క current value ni return chestundi.
- Ee value, component tree lo ee component ki daggaraga unna `<SomeContext.Provider>` yokka `value` prop nunchi vastundi.
- Okavela alanti **Provider** lekunte, `createContext(defaultValue)` lo manam ichina `defaultValue` ni return chestundi.

---

### **Vaadakam (Usage) 🚀**

1.  **Passing data deeply into the tree (Tree lo data ni lothuga pampadam):**
    -   Idi `useContext` yokka primary use case. `prop drilling` (ante, props ni chala levels ki pass cheyadam) ni avoid cheyadaniki vaadataru.

2.  **Updating data passed via context (Context dvaara pass chesina data ni update cheyadam):**
    -   `useContext` anedi data ni read cheyadaniki matrame. Data ni update cheyalante, daanini **`useState` tho kalipi vaadali.**
    -   Parent component lo `useState` tho state ni manage chesi, aa state value ni and `setState` function ni context provider dwaara kindaki pass cheyali. Ee topic meeda manam oka example chustam.
    -   **Diagram for Updating Context with `useState`:**
        ```mermaid
        sequenceDiagram
            participant ParentComponent
            participant ContextProvider
            participant ChildComponent

            ParentComponent->>ParentComponent: Manages state with `useState`
            ParentComponent->>ContextProvider: Passes `value` and `setValue` via Provider's value prop
            ChildComponent->>ChildComponent: Reads `value` and `setValue` using `useContext`
            ChildComponent->>ParentComponent: Calls `setValue` function on an event (like a button click)
            ParentComponent->>ParentComponent: State updates, triggers re-render
            ParentComponent->>ContextProvider: Passes new `value` to the Provider
            ContextProvider->>ChildComponent: Receives new `value` and re-renders
        ```

3.  **Specifying a fallback default value (Default value ni specify cheyadam):**
    -   `createContext('light')` lanti default value ivvadam valla, manam Provider ni wrap cheyadam marchipoina app crash avvakunda untundi. Testing ki kuda idi chala useful.

4.  **Overriding context for a part of the tree (Tree lo oka bhaganiki context ni override cheyadam):**
    -   Manam oka `Provider` lopala inko `Provider` ni same context tho wrap chesi, kotha value ivvochu. Appudu lopala unna components kotha value ni teesukuntayi.

5.  **Optimizing re-renders (Re-renders ni optimize cheyadam):**
    -   Context value ga object or function pass chesetappudu, parent re-render ayinappudalla aa object/function kothaga create avutundi. Daanitho consumers anni anavasaranga re-render avutayi.
    -   Ee samasyani arikattadaniki, manam **`useMemo`** mariyu **`useCallback`** hooks ni vaadali. Idi `useContext` ni vere hooks tho kalipi vaadataniki inko udaharana.
    -   **Note:** `useMemo` and `useCallback` anevi advanced hooks. Manam veeti gurinchi poortiga, detail ga వాటి sonta modules lo cover cheddam. Ippudu just ee problem ni solve cheyadaniki vaadutunnamani gurtunchukondi.

---

### **Samasyalu & Parishkaralu (Troubleshooting) 🛠️**

1.  **"Naa component provider nunchi value ni choodatledu" (My component doesn’t see the value from my provider):**
    -   **Reason 1**: Meeru `<SomeContext.Provider>` ni `useContext` call chese component lopala or kinda render chestunnaru. **Provider** eppudu `useContext` call chese component ki *paina* (ancestor) undali.
    -   **Reason 2**: Meeru component ni `Provider` tho wrap cheyadam marchipoyi undochu.

2.  **"Default value veru ga unna, naaku eppudu `undefined` vastondi" (I am always getting `undefined` from my context although the default value is different):**
    -   **Reason**: Tree lo `Provider` undi, kaani daaniki `value` prop ivvaledu. `<MyContext.Provider>` ante `<MyContext.Provider value={undefined}>` tho samaanam.
    -   **Parishkaram (Solution)**: `Provider` ki eppudu `value` prop ni pass cheyali: `<MyContext.Provider value={someValue}>`.
