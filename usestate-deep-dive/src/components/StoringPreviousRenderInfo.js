import { useState } from 'react';

function CountLabel({ count }) {
  const [prevCount, setPrevCount] = useState(count);
  const [trend, setTrend] = useState(null);

  // This is the advanced pattern: calling set during render.
  // It MUST be in a condition to avoid infinite loops.
  if (prevCount !== count) {
    setPrevCount(count);
    setTrend(count > prevCount ? 'increasing' : 'decreasing');
  }

  return (
    <>
      <h1>{count}</h1>
      {trend && <p>The count is {trend}</p>}
    </>
  );
}


export default function StoringPreviousRenderInfo() {
    const [count, setCount] = useState(0);
    return (
      <>
        <h2>Example 11: Storing Info from Previous Renders</h2>
        <p>This component keeps track of the previous count to show a trend.</p>
        <button onClick={() => setCount(count + 1)}>
          Increment
        </button>
        <button onClick={() => setCount(count - 1)}>
          Decrement
        </button>
        <CountLabel count={count} />
      </>
    );
  }
