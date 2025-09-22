import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext.js'; // Default value is 'light'

function CorrectlyPlacedButton() {
  const theme = useContext(ThemeContext);
  return <button className={`button-${theme}`}>Correctly Placed (Theme: {theme})</button>;
}

function IncorrectlyPlacedButton() {
    const theme = useContext(ThemeContext);
    return <button className={`button-${theme}`}>Incorrectly Placed (Theme: {theme})</button>;
}

export default function Troubleshoot_ProviderScoping() {
  return (
    <>
      <h2>Troubleshooting 1: Component Doesn't See Provider Value</h2>
      <p>This happens when a component using `useContext` is not a descendant of the Provider.</p>

      {/* The Provider wraps the CorrectlyPlacedButton, so it works. */}
      <ThemeContext.Provider value="dark">
        <div style={{ padding: '10px', border: '1px solid blue', margin: '5px' }}>
          <p>This button is inside the Provider's scope.</p>
          <CorrectlyPlacedButton />
        </div>
      </ThemeContext.Provider>

      <div style={{ padding: '10px', border: '1px solid red', margin: '5px' }}>
        <p>This button is outside the Provider's scope. It gets the default value ('light').</p>
        <IncorrectlyPlacedButton />
      </div>
    </>
  );
}
