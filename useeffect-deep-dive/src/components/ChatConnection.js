import { useState, useEffect } from 'react';
import { createConnection } from '../utils/chat.js';

function ChatRoom({ roomId }) {
  const [serverUrl, setServerUrl] = useState('https://localhost:1234');

  useEffect(() => {
    console.log(`Effect setup: Connecting to ${roomId} at ${serverUrl}`);
    const connection = createConnection(serverUrl, roomId);
    connection.connect();

    // The returned function is the cleanup function
    return () => {
      console.log(`Effect cleanup: Disconnecting from ${roomId} at ${serverUrl}`);
      connection.disconnect();
    };
  }, [roomId, serverUrl]); // Dependencies: Effect re-runs if these change

  return (
    <>
      <h3>Welcome to the {roomId} room!</h3>
      <label>
        Server URL:{' '}
        <input
          value={serverUrl}
          onChange={e => setServerUrl(e.target.value)}
        />
      </label>
    </>
  );
}

export default function ChatConnection() {
  const [roomId, setRoomId] = useState('general');
  const [show, setShow] = useState(false);
  return (
    <>
      <h2>Usage 1: Connecting to an External System</h2>
      <p>Open the console and watch the logs as you interact.</p>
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
      <button onClick={() => setShow(!show)}>
        {show ? 'Close chat' : 'Open chat'}
      </button>
      {show && <hr />}
      {show && <ChatRoom roomId={roomId} />}
    </>
  );
}
