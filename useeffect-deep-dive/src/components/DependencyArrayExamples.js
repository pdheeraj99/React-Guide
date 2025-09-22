import { useState, useEffect } from 'react';

export default function DependencyArrayExamples() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // 1. No dependency array: Runs after EVERY render
  useEffect(() => {
    console.log('Effect 1 (No deps): Runs on every render.');
  });

  // 2. Empty dependency array: Runs ONLY ONCE (on mount)
  useEffect(() => {
    console.log('Effect 2 (Empty array []): Runs only on mount.');
  }, []);

  // 3. With dependencies: Runs on mount AND when `count` changes
  useEffect(() => {
    console.log(`Effect 3 (Dep [count]): Runs when count changes. Current count: ${count}`);
  }, [count]);

  return (
    <>
      <h2>Usage 4: Specifying Dependencies</h2>
      <p>Open the console to see the logs from the three different Effects in this component.</p>

      <h3>Update 'count' state</h3>
      <p>Current count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <p><i>(This will trigger Effect 1 and Effect 3)</i></p>

      <hr/>

      <h3>Update 'text' state</h3>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p><i>(This will only trigger Effect 1, because a state change causes a re-render, but the `count` dependency has not changed.)</i></p>
    </>
  );
}
