import { useState, useEffect } from 'react';

// This is a custom hook
function useWindowListener(eventType, listener) {
  useEffect(() => {
    console.log(`Effect setup: Adding ${eventType} listener.`);
    window.addEventListener(eventType, listener);

    // Cleanup function to remove the listener
    return () => {
      console.log(`Effect cleanup: Removing ${eventType} listener.`);
      window.removeEventListener(eventType, listener);
    };
  }, [eventType, listener]); // Re-run if eventType or listener function changes
}

export default function WindowListener() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  // Use our custom hook to subscribe to the 'pointermove' event
  useWindowListener('pointermove', (e) => {
    setPosition({ x: e.clientX, y: e.clientY });
  });

  return (
    <>
      <h2>Usage 2: Listening to a Browser Event (via Custom Hook)</h2>
      <p>Move your mouse over the window.</p>
      <p>Your pointer position is: ({position.x}, {position.y})</p>
    </>
  );
}
