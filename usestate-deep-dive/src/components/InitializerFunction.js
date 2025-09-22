import { useState } from 'react';

function createInitialTodos() {
  const initialTodos = [];
  // This is a pretend expensive calculation
  console.log('Creating initial todos... (This should only run once)');
  for (let i = 0; i < 5; i++) {
    initialTodos.push({
      id: i,
      text: 'Item ' + (i + 1)
    });
  }
  return initialTodos;
}

export default function InitializerFunction() {
  // We pass the function ITSELF, not the result of calling it.
  // React will only call this function during the initial render.
  const [todos, setTodos] = useState(createInitialTodos);
  const [text, setText] = useState('');

  return (
    <>
      <h2>Example 9: Avoiding Recreating Initial State (Initializer Function)</h2>
      <p>Check the console. The "Creating initial todos..." message should only appear once, not when you type.</p>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button onClick={() => {
        setText('');
        setTodos([{
          id: todos.length,
          text: text
        }, ...todos]);
      }}>Add</button>
      <ul>
        {todos.map(item => (
          <li key={item.id}>
            {item.text}
          </li>
        ))}
      </ul>
    </>
  );
}
