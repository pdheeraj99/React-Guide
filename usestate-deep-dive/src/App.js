import './App.css';

// Step 1: Import all the components we created
import Counter from './components/Counter';
import TextField from './components/TextField';
import Checkbox from './components/Checkbox';
import SimpleForm from './components/SimpleForm';
import UpdaterFunctionExample from './components/UpdaterFunctionExample';
import ObjectForm from './components/ObjectForm';
import NestedObjectForm from './components/NestedObjectForm';
import List from './components/List';
import InitializerFunction from './components/InitializerFunction';
import ResettingStateWithKey from './components/ResettingStateWithKey';
import StoringPreviousRenderInfo from './components/StoringPreviousRenderInfo';
import StaleStateInClosure from './components/misc/StaleStateInClosure';

// Troubleshooting Components
import Troubleshoot_LoggingOldState from './components/Troubleshoot_LoggingOldState';
import Troubleshoot_MutatingState from './components/Troubleshoot_MutatingState';
import Troubleshoot_TooManyRerenders from './components/Troubleshoot_TooManyRerenders';
import Troubleshoot_SettingFunctionState from './components/Troubleshoot_SettingFunctionState';


function App() {
  return (
    <div className="App">
      <h1>useState Hook Deep Dive 🚀</h1>
      <p>Ee kinda unna examples ni okkokkati ga uncomment chesi, vaati working ni browser lo choodandi.</p>
      <p>(Uncomment the examples below one by one to see how they work in the browser.)</p>
      <div className="container">

        {/* =================================================================== */}
        {/* Example 1: Counter - Oka simple number state ni manage cheyadam */}
        {/* Uncomment the line below to see the Counter component */}
        {/* <Counter /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Example 2: Text Field - Oka string state ni manage cheyadam */}
        {/* Uncomment the line below to see the TextField component */}
        {/* <TextField /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Example 3: Checkbox - Oka boolean state ni manage cheyadam */}
        {/* Uncomment the line below to see the Checkbox component */}
        {/* <Checkbox /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Example 4: Simple Form - Rendu separate state variables tho form */}
        {/* Uncomment the line below to see the SimpleForm component */}
        {/* <SimpleForm /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Example 5: Updater Function - Previous state meeda depend ayye update */}
        {/* Uncomment the line below to see the UpdaterFunctionExample component */}
        {/* <UpdaterFunctionExample /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Example 6: Object Form - State ni oka object lo manage cheyadam */}
        {/* Uncomment the line below to see the ObjectForm component */}
        {/* <ObjectForm /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Example 7: Nested Object Form - Nested object ni update cheyadam */}
        {/* Uncomment the line below to see the NestedObjectForm component */}
        {/* <NestedObjectForm /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Example 8: List - State lo array ni manage cheyadam */}
        {/* Uncomment the line below to see the List component */}
        {/* <List /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Example 9: Initializer Function - Expensive initial state ni avoid cheyadam */}
        {/* Uncomment the line below to see the InitializerFunction component */}
        {/* <InitializerFunction /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Example 10: Resetting State with Key - Key maarchi state ni reset cheyadam */}
        {/* Uncomment the line below to see the ResettingStateWithKey component */}
        {/* <ResettingStateWithKey /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Example 11: Storing Previous Render Info - Render loni state update */}
        {/* Uncomment the line below to see the StoringPreviousRenderInfo component */}
        {/* <StoringPreviousRenderInfo /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* ================= TROUBLESHOOTING EXAMPLES ====================== */}
        {/* =================================================================== */}

        <hr />
        <h2>Troubleshooting Scenarios 🛠️</h2>
        <p>Ee kinda unna examples common ga vache problems ni చూపిస్తాయి.</p>
        <p>(The examples below demonstrate common problems.)</p>

        {/* =================================================================== */}
        {/* Troubleshooting 1: Logging Old State - State snapshot behavior */}
        {/* Uncomment the line below to see this troubleshooting example */}
        {/* <Troubleshoot_LoggingOldState /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Troubleshooting 2: Mutating State - UI update avvakapovadam */}
        {/* Uncomment the line below to see this troubleshooting example */}
        {/* <Troubleshoot_MutatingState /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Troubleshooting 3: Too Many Re-renders - Infinite loop error */}
        {/* Uncomment cheste ee component app ni crash chestundi! Source code choodandi. */}
        {/* Uncommenting this component will crash the app! Check the source code. */}
        {/* <Troubleshoot_TooManyRerenders /> */}
        {/* =================================================================== */}


        {/* =================================================================== */}
        {/* Troubleshooting 4: Setting Function State - State lo function ni store cheyadam */}
        {/* Uncomment the line below to see this troubleshooting example */}
        {/* <Troubleshoot_SettingFunctionState /> */}
        {/* =================================================================== */}

        <hr />
        <h2>Miscellaneous / Interview Concepts 🧠</h2>

        {/* =================================================================== */}
        {/* Misc 1: Stale State in a Closure */}
        {/* Closures lo "stale state" ane common problem ni ee example చూపిస్తుంది. */}
        {/* <StaleStateInClosure /> */}
        {/* =================================================================== */}

      </div>
    </div>
  );
}

export default App;
