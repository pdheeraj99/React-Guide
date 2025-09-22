import { useContext, useState } from 'react';

// We need a new context to hold both the theme and the function to change it.
import { createContext } from 'react';
const UpdatableThemeContext = createContext(null);

// This component provides the value AND the function to update it.
function UpdatableThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const contextValue = {
    theme: theme,
    setTheme: setTheme,
  };

  return (
    <UpdatableThemeContext.Provider value={contextValue}>
      {children}
    </UpdatableThemeContext.Provider>
  );
}

// A component that consumes the context.
function ThemeToggleButton() {
  // Consume both theme and setTheme from the context.
  const { theme, setTheme } = useContext(UpdatableThemeContext);

  return (
    <button onClick={() => {
      setTheme(theme === 'light' ? 'dark' : 'light');
    }}>
      Switch to {theme === 'light' ? 'dark' : 'light'} theme
    </button>
  );
}

function DisplayPanel() {
  const { theme } = useContext(UpdatableThemeContext);
  return (
    <div className={`panel-${theme}`} style={{ padding: '10px', border: '1px solid black', margin: '10px 0' }}>
      This panel is in {theme} mode.
    </div>
  );
}

export default function UpdatableTheme() {
  return (
    <>
      <h2>Usage 2: Updating Data Passed via Context (useState + useContext)</h2>
      {/* The provider manages the state internally. */}
      <UpdatableThemeProvider>
        <DisplayPanel />
        <ThemeToggleButton />
      </UpdatableThemeProvider>
    </>
  );
}
