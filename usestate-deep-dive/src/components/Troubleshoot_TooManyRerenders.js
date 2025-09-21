import { useState } from 'react';

export default function TooManyRerenders() {
  const [count, setCount] = useState(0);

  // 🚩 INCORRECT: This will cause an infinite loop.
  // 1. The component renders.
  // 2. setCount is called.
  // 3. State changes, which triggers a re-render.
  // 4. Go back to step 1.
  // To see the error, uncomment the line below. Your app will crash.

  // setCount(count + 1);

  // The error is often more subtle, like this:
  // <button onClick={setCount(count + 1)}>
  // This CALLS the function on render, instead of PASSING it.

  return (
    <>
      <h2>Troubleshooting 3: Too Many Re-renders</h2>
      <p>The code for this component contains a line that will crash the app if you uncomment it.</p>
      <p>Check the component's source code to understand why.</p>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        This button is safe
      </button>
    </>
  );
}
