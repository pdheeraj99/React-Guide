import { useState } from 'react';

let nextId = 0;

export default function List() {
  const [name, setName] = useState('');
  const [artists, setArtists] = useState([]);

  return (
    <>
      <h2>Example 8: List (Array)</h2>
      <h3>Inspiring sculptors:</h3>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button onClick={() => {
        // Add a new item to the beginning of the array
        setArtists([
          { id: nextId++, name: name },
          ...artists
        ]);
        setName(''); // Clear the input
      }}>Add</button>
      <ul>
        {artists.map(artist => (
          <li key={artist.id}>{artist.name}</li>
        ))}
      </ul>
    </>
  );
}
