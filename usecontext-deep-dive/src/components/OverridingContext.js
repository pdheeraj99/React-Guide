import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext.js';

function Button() {
  const theme = useContext(ThemeContext);
  return <button className={`button-${theme}`}>A {theme} button</button>;
}

function Section({ children }) {
  return <section style={{ padding: '10px', border: '1px solid grey', margin: '5px' }}>{children}</section>;
}

export default function OverridingContext() {
  return (
    <>
      <h2>Usage 3: Overriding Context for a Part of the Tree</h2>
      {/* The outer provider sets the theme to "dark" */}
      <ThemeContext.Provider value="dark">
        <Section>
          <p>This section is inside the dark theme provider.</p>
          <Button />

          {/* The inner provider overrides the theme to "light" for its children */}
          <ThemeContext.Provider value="light">
            <Section>
              <p>This nested section is inside the light theme provider.</p>
              <Button />
            </Section>
          </ThemeContext.Provider>

        </Section>
      </ThemeContext.Provider>
    </>
  );
}
