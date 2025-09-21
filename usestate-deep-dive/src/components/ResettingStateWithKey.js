import { useState } from 'react';

function Form() {
  const [name, setName] = useState('Taylor');

  return (
    <>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <p>Hello, {name}.</p>
    </>
  );
}

export default function ResettingStateWithKey() {
  const [version, setVersion] = useState(0);

  function handleReset() {
    setVersion(version + 1);
  }

  return (
    <>
      <h2>Example 10: Resetting State with a Key</h2>
      <p>Type in the input below. Then click the reset button. The input will reset because the Form's "key" has changed.</p>
      <button onClick={handleReset}>Reset</button>
      <Form key={version} />
    </>
  );
}
