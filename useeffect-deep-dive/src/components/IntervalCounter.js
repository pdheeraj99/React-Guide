import { useState, useEffect } from 'react';

export default function IntervalCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Effect setup: Starting interval.');

    const intervalId = setInterval(() => {
      // By using the updater function, we don't need `count` in our dependency array.
      // Ee updater function vaadadam valla, manaki dependency array lo 'count' avasaram ledu.
      setCount(c => c + 1);
    }, 1000);

    // The cleanup function clears the interval.
    return () => {
      console.log('Effect cleanup: Clearing interval.');
      clearInterval(intervalId);
    };
  }, []); // An empty dependency array means this effect runs only once on mount.

  return (
    <>
      <h2>Usage 5: Updating State from an Effect (Interval)</h2>
      <p>This counter updates every second using an interval set in `useEffect`.</p>
      <h1>{count}</h1>
    </>
  );
}
