import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext.js'; // Default value is 'light'

function MyComponent() {
  const theme = useContext(ThemeContext);
  return <p>The value from context is: {theme === undefined ? 'undefined' : theme}</p>;
}

export default function Troubleshoot_MissingValueProp() {
  return (
    <>
      <h2>Troubleshooting 2: Getting `undefined` Despite a Default Value</h2>
      <p>This happens when you render a Provider but forget the `value` prop.</p>

      <div style={{ padding: '10px', border: '1px solid red', margin: '5px' }}>
        <p><b>Problem:</b> This Provider has no `value` prop. It's like passing `value={'{undefined}'}`.</p>
        <ThemeContext.Provider>
          <MyComponent />
        </ThemeContext.Provider>
      </div>

      <div style={{ padding: '10px', border: '1px solid green', margin: '5px' }}>
        <p><b>Correct:</b> This Provider has a `value` prop.</p>
        <ThemeContext.Provider value="dark">
          <MyComponent />
        </ThemeContext.Provider>
      </div>
    </>
  );
}
