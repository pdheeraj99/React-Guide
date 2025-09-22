import { useState } from 'react';

export default function UpdaterFunctionExample() {
  const [age, setAge] = useState(42);

  function increment() {
    // By passing a function, we ensure we are working with the latest state value.
    // React queues these functions and executes them in order.
    setAge(a => a + 1);
  }

  return (
    <>
      <h2>Example 5: Updating Based on Previous State (Updater Function)</h2>
      <h1>Your age: {age}</h1>
      <button onClick={() => {
        increment();
        increment();
        increment();
      }}>+3</button>
      <button onClick={() => {
        increment();
      }}>+1</button>
    </>
  );
}
