import { useState, useEffect } from 'react';

export default function Troubleshoot_InfiniteLoop() {
  const [count, setCount] = useState(0);

  // 🚩 DANGER: This causes an infinite loop.
  // The Effect depends on `count`, but it also SETS the `count`.
  // This means every time it runs, it triggers itself to run again.
  // Uncomment the useEffect below to see the app crash.

  /*
  useEffect(() => {
    // This will cause "Too many re-renders"
    setCount(count + 1);
  }, [count]);
  */

  // ✅ The fix is often to use the updater function, which removes the dependency.
  /*
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount(c => c + 1); // No dependency on `count` needed
    }, 1000);
    return () => clearInterval(intervalId);
  }, []); // Runs only once
  */

  return (
    <>
      <h2>Troubleshooting 2: Infinite Re-render Loop</h2>
      <p>The code for this component contains a `useEffect` that will crash the app if you uncomment it.</p>
      <p>It demonstrates an infinite loop where the Effect's state update triggers the Effect itself.</p>
      <p>Current count (updated safely): {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment Safely
      </button>
    </>
  );
}
