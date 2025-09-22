import { useState } from 'react';

export default function StaleStateInClosure() {
  const [count, setCount] = useState(0);

  function handleShowAlert() {
    // This timeout creates a closure.
    // Ee timeout oka closure ni create chestundi.
    setTimeout(() => {
      // This `count` is the value from when the timeout was scheduled, not the latest value.
      // Ee `count` anedi timeout schedule chesinappudu unna value, latest value kaadu.
      // This is "stale state".
      alert('Stale count from closure: ' + count);
    }, 3000);
  }

  return (
    <>
      <h3>Misc: Stale State in a Closure</h3>
      <p>This is a classic interview question and a common source of bugs.</p>
      <p>
        <b>Instructions:</b>
        <ol>
          <li>Click "Increment" a few times (e.g., to 5).</li>
          <li>Click "Show Alert After 3 Seconds".</li>
          <li>Quickly click "Increment" a few more times.</li>
          <li>When the alert appears, it will show the count from when you clicked the alert button (5), not the final count. This is "stale state".</li>
        </ol>
      </p>
      <p>Current Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={handleShowAlert}>
        Show Alert After 3 Seconds
      </button>
    </>
  );
}
