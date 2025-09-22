import { useState } from 'react';

export default function MutatingState() {
  const [user, setUser] = useState({ name: 'Joe', age: 30 });

  function handleIncorrectUpdate() {
    // 🚩 INCORRECT: This mutates the object directly.
    // React sees the object reference hasn't changed and won't re-render.
    user.age = user.age + 1;
    setUser(user);
    console.log('Incorrectly tried to update age to:', user.age);
    alert('You clicked the incorrect update button. Check the console. The UI will NOT update because the state object was mutated directly.');
  }

  function handleCorrectUpdate() {
    // ✅ CORRECT: Create a new object to replace the old one.
    setUser({ ...user, age: user.age + 1 });
  }

  return (
    <>
      <h2>Troubleshooting 2: Mutating State</h2>
      <p>User: {user.name}, Age: {user.age}</p>
      <button onClick={handleIncorrectUpdate}>
        Increment Age (Incorrect Way)
      </button>
      <button onClick={handleCorrectUpdate}>
        Increment Age (Correct Way)
      </button>
    </>
  );
}
