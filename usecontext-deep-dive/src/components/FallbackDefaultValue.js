import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext.js'; // We defined the default as 'light' here

function Button() {
  const theme = useContext(ThemeContext);
  return <button className={`button-${theme}`}>Button is using "{theme}" theme</button>;
}

export default function FallbackDefaultValue() {
  return (
    <>
      <h2>Usage 4: Specifying a Fallback Default Value</h2>

      <div style={{ padding: '10px', border: '1px solid blue', margin: '5px' }}>
        <p>This button is inside a Provider. It will use the value from the provider ("dark").</p>
        <ThemeContext.Provider value="dark">
          <Button />
        </ThemeContext.Provider>
      </div>

      <div style={{ padding: '10px', border: '1px solid green', margin: '5px' }}>
        <p>This button is NOT inside a Provider. It will use the default value from `createContext` ("light").</p>
        <Button />
      </div>
    </>
  );
}
