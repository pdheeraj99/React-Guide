import { useState, useEffect } from 'react';

const serverUrl = 'https://localhost:1234';

export default function UnnecessaryDependencies() {
  const [roomId, setRoomId] = useState('general');
  const [message, setMessage] = useState('');

  // 🚩 Problematic: The 'options' object is a dependency, but it's
  // created from scratch on every re-render, so the Effect runs too often.
  // Uncomment this block to see the problematic behavior.
  /*
  const options = { serverUrl: serverUrl, roomId: roomId };
  useEffect(() => {
    console.log('Problematic Effect is running');
    // const connection = createConnection(options);
    // connection.connect();
    // return () => connection.disconnect();
  }, [options]);
  */

  // ✅ Correct: The object is created *inside* the Effect.
  // The Effect now only depends on `roomId`, which is a string and
  // only changes when it's actually different.
  useEffect(() => {
    console.log(`Correct Effect is running because roomId changed to: ${roomId}`);
    const options = {
      serverUrl: serverUrl,
      roomId: roomId
    };
    // const connection = createConnection(options);
    // connection.connect();
    // return () => connection.disconnect();
  }, [roomId]);

  return (
    <>
      <h2>Usage 6: Removing Unnecessary Dependencies</h2>
      <p>Open the console. Notice that the "Correct Effect" only runs when you change the room, not when you type a message.</p>
      <p>If you uncomment the "Problematic Effect" in the code, it will run every time you type.</p>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <hr/>
      <input value={message} onChange={e => setMessage(e.target.value)} placeholder="Type your message here" />
    </>
  );
}
