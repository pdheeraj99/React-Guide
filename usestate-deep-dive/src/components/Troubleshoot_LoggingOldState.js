import { useState } from 'react';

export default function LoggingOldState() {
  const [count, setCount] = useState(0);

  function handleClick() {
    const nextCount = count + 1;
    setCount(nextCount);

    // 🚩 This will log the OLD value (the "snapshot" from this render)
    // Ee console.log lo paatha value (ee render yokka snapshot) matrame kanipistundi.
    console.log('After setting state, count is:', count);

    // ✅ To get the new value, use the variable you created for it.
    // Kottha value choodalante, manam create chesina variable ni vaadali.
    console.log('The nextCount variable holds the new value:', nextCount);
  }

  return (
    <>
      <h2>Troubleshooting 1: Logging Old State</h2>
      <p>Check the console after clicking the button.</p>
      <button onClick={handleClick}>
        Increment Count
      </button>
      <p>Current count: {count}</p>
    </>
  );
}
