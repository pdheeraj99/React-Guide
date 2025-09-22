import './App.css';

// Usage Components
import ChatConnection from './components/ChatConnection';
import WindowListener from './components/WindowListener';
import DataFetching from './components/DataFetching';
import DependencyArrayExamples from './components/DependencyArrayExamples';
import IntervalCounter from './components/IntervalCounter';
import UnnecessaryDependencies from './components/UnnecessaryDependencies';
import ClientOnlyContent from './components/ClientOnlyContent';

import FetchOnClick from './components/misc/FetchOnClick';

// Troubleshooting Components
import Troubleshoot_EffectRunsTwice from './components/Troubleshoot_EffectRunsTwice';
import Troubleshoot_InfiniteLoop from './components/Troubleshoot_InfiniteLoop';
import Troubleshoot_Flicker from './components/Troubleshoot_Flicker';

function App() {
  return (
    <div className="App">
      <h1>useEffect Hook Deep Dive 🔄</h1>
      <p>Ee kinda unna examples ni okkokkati ga uncomment chesi, vaati working ni browser lo choodandi.</p>
      <p>(Uncomment the examples below one by one to see how they work in the browser.)</p>

      <div className="container">
        <h2>Usage Examples 🚀</h2>

        {/* =================================================================== */}
        {/* Usage 1: Connecting to an External System (Chat Server) */}
        {/* Ee example lo, effect bayata system (chat server) tho sync avutundi. */}
        {/* Dependencies maarinappudu (e.g., room maarinappudu) cleanup function ela run avutundo gamaninchandi. */}
        {/* <ChatConnection /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Usage 2: Listening to a Browser Event (via Custom Hook) */}
        {/* `useEffect` logic ni reusable custom hook lo ela pettalo ee example చూపిస్తుంది. */}
        {/* <WindowListener /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Usage 3: Fetching Data */}
        {/* API nunchi data fetch cheyadam, mariyu race conditions ni `ignore` flag tho ela handle cheyalo choodandi. */}
        {/* <DataFetching /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Usage 4: Specifying Dependencies */}
        {/* Dependency array yokka 3 mukhyaమైన behaviors ni ee component చూపిస్తుంది. Console choodandi. */}
        {/* Note: This also demonstrates the "My Effect runs after every re-render" troubleshooting scenario. */}
        {/* <DependencyArrayExamples /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Usage 5: Updating State from an Effect (Interval) */}
        {/* `setInterval` tho state ni update chesetappudu, updater function vaadadam valla dependency ni ela avoid cheyacho choodandi. */}
        {/* <IntervalCounter /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Usage 6: Removing Unnecessary Dependencies */}
        {/* Prathi render lo create ayye object/function dependency valla effect anavasaranga re-run avvakunda ela aapalo choodandi. */}
        {/* <UnnecessaryDependencies /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Usage 7: Displaying Different Content on Server and Client */}
        {/* SSR (Server-Side Rendering) lo client-only content ni ela render cheyalo ee example చూపిస్తుంది. */}
        {/* <ClientOnlyContent /> */}
        {/* =================================================================== */}
      </div>

      <div className="container">
        <h2>Troubleshooting Scenarios 🛠️</h2>

        {/* =================================================================== */}
        {/* Troubleshooting 1: Effect Runs Twice on Mount */}
        {/* `StrictMode` valla development lo effect enduku rendu sarlu run avutundo ardham chesukondi. Console choodandi. */}
        {/* <Troubleshoot_EffectRunsTwice /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Troubleshooting 2: Infinite Re-render Loop */}
        {/* Ee component code lo unna effect ni uncomment cheste app crash avutundi. Enduko ardham chesukondi. */}
        {/* <Troubleshoot_InfiniteLoop /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Troubleshooting 3: Visual Flicker */}
        {/* `useEffect` tho DOM manipulation chesetappudu flicker enduku vastundi, `useLayoutEffect` daanini ela fix chestundo choodandi. */}
        {/* <Troubleshoot_Flicker /> */}
        {/* =================================================================== */}
      </div>

      <div className="container">
        <h2>Miscellaneous / Interview Concepts 🧠</h2>

        {/* =================================================================== */}
        {/* Misc 1: Fetching Data on a Click Event */}
        {/* Oka user event (click) ki response ga data ni ela fetch cheyalo ee example చూపిస్తుంది. */}
        {/* <FetchOnClick /> */}
        {/* =================================================================== */}
      </div>
    </div>
  );
}

export default App;
