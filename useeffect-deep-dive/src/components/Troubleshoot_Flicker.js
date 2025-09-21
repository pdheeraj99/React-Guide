import { useState, useEffect, useLayoutEffect } from 'react';

export default function Troubleshoot_Flicker() {
  const [show, setShow] = useState(false);

  return (
    <>
      <h2>Troubleshooting 3: Visual Flicker with useEffect</h2>
      <p>Click the button. You might see a tooltip briefly appear at the top before it is repositioned.</p>
      <p>This is because `useEffect` runs *after* the browser has painted the screen.</p>
      <p>Check the code to see the `useLayoutEffect` solution (commented out).</p>
      <button onClick={() => setShow(s => !s)}>
        {show ? 'Hide' : 'Show'} Tooltip
      </button>
      {show && <Tooltip />}
    </>
  );
}

function Tooltip() {
  const [tooltipHeight, setTooltipHeight] = useState(0);
  const ref = useState(null);

  // With useEffect, you might see a flicker.
  // The component renders, the tooltip appears at top: 0,
  // THEN the effect runs and moves it.
  useEffect(() => {
    if (ref.current) {
      const { height } = ref.current.getBoundingClientRect();
      setTooltipHeight(height);
      console.log('useEffect ran. Tooltip height:', height);
    }
  }, []);

  // ✅ With useLayoutEffect, the logic runs *before* the browser paints.
  // The user never sees the initial position. No flicker.
  // To test, comment out the useEffect above and uncomment this one.
  /*
  useLayoutEffect(() => {
    if (ref.current) {
      const { height } = ref.current.getBoundingClientRect();
      setTooltipHeight(height);
      console.log('useLayoutEffect ran. Tooltip height:', height);
    }
  }, []);
  */

  return (
    <div className="tooltip-container">
      <div
        ref={ref}
        className="tooltip-popup"
        style={{ top: -tooltipHeight }}
      >
        Some tooltip text
      </div>
    </div>
  );
}
