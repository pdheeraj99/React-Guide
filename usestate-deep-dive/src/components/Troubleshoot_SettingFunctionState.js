import { useState } from 'react';

function someFunction() {
  console.log("This is just a function to be stored.");
}

export default function SettingFunctionState() {
  // 🚩 INCORRECT: React thinks someFunction is an initializer and calls it.
  // const [fn, setFn] = useState(someFunction);

  // ✅ CORRECT: Wrap it in an arrow function to store the function itself.
  const [fn, setFn] = useState(() => someFunction);

  function handleClick() {
    // 🚩 INCORRECT: React thinks you're passing an updater function.
    // setFn(someOtherFunction);

    // ✅ CORRECT: Wrap it to store the function.
    setFn(() => someOtherFunction);
    alert("State has been set to the someOtherFunction. Check the console.");
  }

  function someOtherFunction() {
      console.log("This is the new function that was stored.");
  }

  return (
    <>
      <h2>Troubleshooting 4: Setting State to a Function</h2>
      <p>Check this component's code to see the wrong way and the right way to store a function in state.</p>
      <button onClick={handleClick}>
        Set state to a different function
      </button>
      <button onClick={() => fn()}>
        Run the stored function
      </button>
    </>
  );
}
