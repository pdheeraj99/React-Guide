import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext.js';

// This is a deeply nested component that needs the theme.
function Button({ children }) {
  // 3. Consume the context value with the useContext hook.
  // `useContext` hook tho manam context value ni consume (teesukuntunnam) chestunnam.
  const theme = useContext(ThemeContext);
  const className = 'button-' + theme;
  return (
    <button className={className}>
      {children}
    </button>
  );
}

function Panel({ title, children }) {
  const theme = useContext(ThemeContext);
  const className = 'panel-' + theme;
  return (
    <section className={className}>
      <h1>{title}</h1>
      {children}
    </section>
  )
}

// This component doesn't know about the theme, it just passes its children down.
function Form() {
  return (
    <Panel title="Welcome">
      <Button>Sign up</Button>
      <Button>Log in</Button>
    </Panel>
  );
}

// This is the top-level component for this example.
export default function SimpleThemedPage() {
  return (
    <>
      <h2>Usage 1: Passing Data Deeply (Simple Example)</h2>
      {/* 2. Provide the context value to all children. */}
      {/* Manam create chesina context ki `Provider` component tho value ni andistunnam. */}
      <ThemeContext.Provider value="dark">
        <Form />
      </ThemeContext.Provider>
    </>
  );
}
