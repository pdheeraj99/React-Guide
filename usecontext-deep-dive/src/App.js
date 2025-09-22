import './App.css';

// Usage Components
import SimpleThemedPage from './components/SimpleThemedPage';
import UpdatableTheme from './components/UpdatableTheme';
import OverridingContext from './components/OverridingContext';
import FallbackDefaultValue from './components/FallbackDefaultValue';
import OptimizedContext from './components/OptimizedContext';

import CustomProviderPattern from './components/misc/CustomProviderPattern';

// Troubleshooting Components
import Troubleshoot_ProviderScoping from './components/Troubleshoot_ProviderScoping';
import Troubleshoot_MissingValueProp from './components/Troubleshoot_MissingValueProp';

function App() {
  return (
    <div className="App">
      <h1>useContext Hook Deep Dive 🛰️</h1>
      <p>Ee kinda unna examples ni okkokkati ga uncomment chesi, vaati working ni browser lo choodandi.</p>
      <p>(Uncomment the examples below one by one to see how they work in the browser.)</p>

      <div className="container">
        <h2>Usage Examples 🚀</h2>

        {/* =================================================================== */}
        {/* Usage 1: Passing Data Deeply (Simple Example) */}
        {/* `useContext` tho "prop drilling" ni ela avoid cheyacho ee simple example చూపిస్తుంది. */}
        {/* <SimpleThemedPage /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Usage 2: Updating Data Passed via Context */}
        {/* `useState` tho `useContext` ni kalipi, context value ni ela update cheyacho choodandi. */}
        {/* <UpdatableTheme /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Usage 3: Overriding Context */}
        {/* Oka provider lopala inko provider petti, context value ni ela override cheyacho choodandi. */}
        {/* <OverridingContext /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Usage 4: Fallback Default Value */}
        {/* Provider leni chota, `createContext` lo ichina default value ela vastundo ee example చూపిస్తుంది. */}
        {/* <FallbackDefaultValue /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Usage 5: Optimizing Re-renders */}
        {/* `useMemo` and `useCallback` tho context consumers anavasaranga re-render avvakunda ela cheyalo choodandi. */}
        {/* <OptimizedContext /> */}
        {/* =================================================================== */}

      </div>

      <div className="container">
        <h2>Troubleshooting Scenarios 🛠️</h2>

        {/* =================================================================== */}
        {/* Troubleshooting 1: Provider Scoping */}
        {/* Component provider ki bayata unte value enduku choodaledo ee example a clear chestundi. */}
        {/* <Troubleshoot_ProviderScoping /> */}
        {/* =================================================================== */}

        {/* =================================================================== */}
        {/* Troubleshooting 2: Missing `value` prop */}
        {/* Provider ki `value` prop ivvadam marchipothe, default value unna `undefined` enduku vastundo choodandi. */}
        {/* <Troubleshoot_MissingValueProp /> */}
        {/* =================================================================== */}
      </div>

      <div className="container">
        <h2>Miscellaneous / Interview Concepts 🧠</h2>

        {/* =================================================================== */}
        {/* Misc 1: Custom Provider Pattern */}
        {/* State logic ni oka custom provider lo encapsulate chese ee clean pattern ni choodandi. */}
        {/* <CustomProviderPattern /> */}
        {/* =================================================================== */}
      </div>
    </div>
  );
}

export default App;
